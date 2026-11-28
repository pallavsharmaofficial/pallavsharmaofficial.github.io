package com.ezymind.clear17;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.util.Locale;

/** Hosts the Clear in 17 web app. Adds what a WebView lacks: a spoken voice for sessions, daily reminders and keep-awake. */
public class MainActivity extends Activity {
    static final String URL = "https://pallavsharmaofficial.github.io/clear17/";
    private WebView web;
    private TextToSpeech tts;
    private boolean ttsReady;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        tts = new TextToSpeech(this, s -> {
            if (s != TextToSpeech.SUCCESS) return;
            int r = tts.setLanguage(new Locale("en", "IN"));
            if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) tts.setLanguage(Locale.UK);
            tts.setPitch(0.95f);
            tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String id) {}
                @Override public void onDone(String id) { done(id); }
                @Override public void onError(String id) { done(id); }
            });
            ttsReady = true;
        });

        web = new WebView(this);
        setContentView(web);
        WebSettings ws = web.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setMediaPlaybackRequiresUserGesture(false);
        web.addJavascriptInterface(new Bridge(), "Clear17Android");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if ("pallavsharmaofficial.github.io".equals(u.getHost()) && u.getPath() != null && u.getPath().startsWith("/clear17")) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) {}
                return true;
            }
        });
        if (state != null) web.restoreState(state); else web.loadUrl(urlFor(getIntent()));
    }

    private static String urlFor(Intent i) {
        String hash = i != null ? i.getStringExtra("hash") : null;
        return hash != null ? URL + "#" + hash : URL;
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        String hash = i.getStringExtra("hash");
        if (hash != null) web.evaluateJavascript("location.hash='" + hash.replaceAll("[^a-z0-9-]", "") + "'", null);
    }

    private void done(String id) {
        String safe = id.replaceAll("[^A-Za-z0-9_]", "");
        runOnUiThread(() -> web.evaluateJavascript("window.__ttsDone&&window.__ttsDone('" + safe + "')", null));
    }

    @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.clear17Back?window.clear17Back():false", handled -> {
            if ("true".equals(handled)) return;
            if (web.canGoBack()) web.goBack(); else finish();
        });
    }

    @Override protected void onDestroy() { if (tts != null) tts.shutdown(); web.destroy(); super.onDestroy(); }

    private class Bridge {
        @JavascriptInterface
        public void speak(String text, float rate, String id) {
            if (!ttsReady) { done(id); return; }
            tts.setSpeechRate(rate);
            Bundle p = new Bundle();
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, p, id);
        }

        @JavascriptInterface
        public void stop() { if (tts != null) tts.stop(); }

        @JavascriptInterface
        public void keepAwake(boolean on) {
            runOnUiThread(() -> {
                if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            });
        }

        @JavascriptInterface
        public void setReminders(String morning, String evening, String startDate) {
            if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
                runOnUiThread(() -> requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 2));
            Reminders.save(MainActivity.this, morning, evening, startDate);
            Reminders.schedule(MainActivity.this);
        }

        @JavascriptInterface
        public void cancelReminders() { Reminders.cancel(MainActivity.this); }
    }
}
