package com.gagafutzi.mindbuild;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

/* Capacitor's generated activity, plus the one plugin that lives in this app
   rather than in a package (tools/apk/native/ListenServicePlugin.java). */
public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(ListenServicePlugin.class);
        super.onCreate(savedInstanceState);
    }
}
