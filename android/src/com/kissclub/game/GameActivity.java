package com.kissclub.game;

import android.app.Activity;
import android.graphics.Color;
import android.os.Bundle;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayInputStream;
import java.io.IOException;

public final class GameActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String ENTRY = "https://" + HOST + "/index.html";
    private WebView game;

    @Override
    public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(Color.rgb(251, 224, 240));
        getWindow().setNavigationBarColor(Color.rgb(75, 43, 82));
        game = new WebView(this);
        game.setBackgroundColor(Color.rgb(253, 247, 252));
        WebSettings settings = game.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);

        game.setWebViewClient(new AssetClient());

        setContentView(game);
        game.loadUrl(ENTRY);
    }

    private final class AssetClient extends WebViewClient {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return !ENTRY.equals(request.getUrl().toString());
            }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                String path = request.getUrl().getPath();
                if (!"https".equals(request.getUrl().getScheme()) || !HOST.equals(request.getUrl().getHost())
                        || !"GET".equals(request.getMethod()) || path == null
                        || !path.matches("/[A-Za-z0-9._/-]+") || path.contains("..")) {
                    return notFound();
                }

                String extension = path.substring(path.lastIndexOf('.') + 1);
                String mime;
                switch (extension) {
                    case "html": mime = "text/html"; break;
                    case "css": mime = "text/css"; break;
                    case "js": mime = "text/javascript"; break;
                    case "woff2": mime = "font/woff2"; break;
                    case "txt": mime = "text/plain"; break;
                    default: return notFound();
                }
                try {
                    String encoding = extension.equals("woff2") ? null : "UTF-8";
                    return new WebResourceResponse(mime, encoding, getAssets().open("game" + path));
                } catch (IOException ignored) {
                    return notFound();
                }
            }
    }

    private static WebResourceResponse notFound() {
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
            java.util.Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
    }

    @Override
    protected void onPause() {
        game.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        game.onResume();
    }

    @Override
    protected void onDestroy() {
        setContentView(new android.widget.FrameLayout(this));
        game.destroy();
        super.onDestroy();
    }
}
