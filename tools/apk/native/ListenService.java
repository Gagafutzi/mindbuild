package com.gagafutzi.mindbuild;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;

/**
 * Keeps the app alive while Syllogimous's Listen mode plays with the screen off.
 *
 * Listen plays one audio file at a time from the WebView, and the WebView plays
 * on in the background by itself. What stops it on Android is the system: an app
 * with nothing in the foreground is cached, then frozen or killed, and the sound
 * stops mid-sentence a few minutes into a walk. A foreground service of the
 * media-playback type is how an app says it is playing something the user is
 * listening to, and the notification it must show doubles as the lock screen's
 * controls, which the WebView does not provide (Chrome turns the page's Media
 * Session into a notification; a WebView does not).
 *
 * A partial wake lock is held while playing, for the one moment the audio does
 * not cover: between one chunk of the session ending and the next starting, the
 * page has to hand over files, and a CPU that slept there would end the walk.
 */
public class ListenService extends Service {

    static final String ACTION_START = "listen.start";
    static final String ACTION_PAUSE = "listen.pause";
    static final String ACTION_PLAY = "listen.play";
    static final String ACTION_STOP = "listen.stop";

    private static final String CHANNEL = "listen";
    private static final int NOTIFICATION = 7301;
    /* A ceiling, not a plan: released on pause and stop; this only bounds a page that died without saying so. */
    private static final long WAKE_MS = 4L * 60 * 60 * 1000;

    /** The running service, for the plugin to update; null when there is none. */
    static ListenService current;

    private String title = "Listen";
    private String text = "";
    private boolean playing = true;
    private PowerManager.WakeLock wake;

    @Override
    public void onCreate() {
        super.onCreate();
        current = this;
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel ch = new NotificationChannel(CHANNEL, "Listening", NotificationManager.IMPORTANCE_LOW);
            ch.setDescription("Shown while a Listen session plays, with its controls");
            ch.setShowBadge(false);
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) nm.createNotificationChannel(ch);
        }
        PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
        if (pm != null) {
            wake = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "mindbuild:listen");
            wake.setReferenceCounted(false);
        }
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        String action = intent != null ? intent.getAction() : null;
        if (ACTION_START.equals(action)) {
            if (intent.hasExtra("title")) title = intent.getStringExtra("title");
            if (intent.hasExtra("text")) text = intent.getStringExtra("text");
            playing = true;
            /* Within the few seconds Android allows after startForegroundService. */
            if (Build.VERSION.SDK_INT >= 29) {
                startForeground(NOTIFICATION, build(), ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
            } else {
                startForeground(NOTIFICATION, build());
            }
            holdWake();
        } else if (ACTION_PAUSE.equals(action) || ACTION_PLAY.equals(action) || ACTION_STOP.equals(action)) {
            /* A notification button: the page decides, and tells us back through update or stop. */
            ListenServicePlugin.emitAction(action.substring("listen.".length()));
        }
        return START_NOT_STICKY;
    }

    /** New words or a new state from the page. */
    void update(String newTitle, String newText, Boolean nowPlaying) {
        if (newTitle != null) title = newTitle;
        if (newText != null) text = newText;
        if (nowPlaying != null) playing = nowPlaying;
        if (playing) holdWake(); else dropWake();
        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) nm.notify(NOTIFICATION, build());
    }

    private void holdWake() {
        if (wake != null) wake.acquire(WAKE_MS);
    }

    private void dropWake() {
        if (wake != null && wake.isHeld()) wake.release();
    }

    private PendingIntent self(String action, int code) {
        Intent i = new Intent(this, ListenService.class).setAction(action);
        return PendingIntent.getService(this, code, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    @SuppressWarnings("deprecation")
    private Notification build() {
        Notification.Builder b = Build.VERSION.SDK_INT >= 26
            ? new Notification.Builder(this, CHANNEL)
            : new Notification.Builder(this);
        Intent open = getPackageManager().getLaunchIntentForPackage(getPackageName());
        if (open != null) {
            open.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            b.setContentIntent(PendingIntent.getActivity(this, 1, open,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));
        }
        b.setSmallIcon(playing ? android.R.drawable.ic_media_play : android.R.drawable.ic_media_pause)
            .setContentTitle(title)
            .setContentText(text)
            .setOngoing(playing)
            .setShowWhen(false)
            .setOnlyAlertOnce(true)
            .setCategory(Notification.CATEGORY_TRANSPORT)
            .setVisibility(Notification.VISIBILITY_PUBLIC)
            .addAction(new Notification.Action.Builder(
                playing ? android.R.drawable.ic_media_pause : android.R.drawable.ic_media_play,
                playing ? "Pause" : "Resume",
                self(playing ? ACTION_PAUSE : ACTION_PLAY, 2)).build())
            .addAction(new Notification.Action.Builder(
                android.R.drawable.ic_menu_close_clear_cancel, "Stop", self(ACTION_STOP, 3)).build())
            .setStyle(new Notification.MediaStyle().setShowActionsInCompactView(0, 1));
        return b.build();
    }

    /* Swiped out of recents: the page and its audio are gone, so the notification goes too. */
    @Override
    public void onTaskRemoved(Intent rootIntent) {
        stopSelf();
    }

    @Override
    public void onDestroy() {
        dropWake();
        if (current == this) current = null;
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
