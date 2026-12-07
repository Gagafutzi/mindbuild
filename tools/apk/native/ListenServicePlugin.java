package com.gagafutzi.mindbuild;

import android.Manifest;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * The page's handle on ListenService (Syllogimous's Listen mode).
 *
 *   start({ title, text })            the session began: go to the foreground
 *   update({ title, text, playing })  a new puzzle, or paused / playing again
 *   stop()                            the session is over
 *
 * and an "action" event, { action: "pause" | "play" | "stop" }, when a button on
 * the notification is pressed. The page carries the button out and reports the
 * new state with update or stop, so the notification never claims a state the
 * page is not in.
 */
@CapacitorPlugin(name = "ListenService")
public class ListenServicePlugin extends Plugin {

    private static ListenServicePlugin loaded;

    @Override
    public void load() {
        loaded = this;
    }

    static void emitAction(String action) {
        ListenServicePlugin p = loaded;
        if (p == null) return;
        JSObject data = new JSObject();
        data.put("action", action);
        p.notifyListeners("action", data);
    }

    @PluginMethod
    public void start(PluginCall call) {
        Context ctx = getContext();
        /* Android 13 and up shows the notification only with permission. Asked
           once and not waited on: the service plays either way. */
        Activity act = getActivity();
        if (Build.VERSION.SDK_INT >= 33 && act != null &&
            ctx.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            act.requestPermissions(new String[] { Manifest.permission.POST_NOTIFICATIONS }, 7302);
        }
        Intent i = new Intent(ctx, ListenService.class).setAction(ListenService.ACTION_START);
        i.putExtra("title", call.getString("title", "Listen"));
        i.putExtra("text", call.getString("text", ""));
        try {
            if (Build.VERSION.SDK_INT >= 26) ctx.startForegroundService(i); else ctx.startService(i);
            call.resolve();
        } catch (Exception e) {
            /* Refused, e.g. started from the background on Android 12+: the page
               plays on as it would in a browser. */
            call.reject("Could not start the listening service: " + e.getMessage());
        }
    }

    @PluginMethod
    public void update(PluginCall call) {
        final String title = call.getString("title");
        final String text = call.getString("text");
        final Boolean playing = call.getBoolean("playing");
        getActivity().runOnUiThread(() -> {
            ListenService s = ListenService.current;
            if (s != null) s.update(title, text, playing);
        });
        call.resolve();
    }

    @PluginMethod
    public void stop(PluginCall call) {
        Context ctx = getContext();
        ctx.stopService(new Intent(ctx, ListenService.class));
        call.resolve();
    }

    @Override
    protected void handleOnDestroy() {
        Context ctx = getContext();
        ctx.stopService(new Intent(ctx, ListenService.class));
        if (loaded == this) loaded = null;
    }
}
