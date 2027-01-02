package io.github.tiktiny.lomdot;

import android.app.ActivityManager;
import android.content.Context;
import android.content.pm.ActivityInfo;
import android.os.Bundle;

import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(LockTaskPlugin.class);
        super.onCreate(savedInstanceState);
        applyKidsMode(isLocked());
    }

    @Override
    public void onResume() {
        super.onResume();
        applyKidsMode(isLocked());
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) applyKidsMode(isLocked());
    }

    boolean isLocked() {
        ActivityManager am = (ActivityManager) getSystemService(Context.ACTIVITY_SERVICE);
        return am != null && am.getLockTaskModeState() != ActivityManager.LOCK_TASK_MODE_NONE;
    }

    /* מצב ילדים: מסך מלא בלי שורות המערכת. מצב רגיל: השורות מוצגות. */
    void applyKidsMode(boolean kids) {
        WindowInsetsControllerCompat c =
                WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        if (kids) {
            WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
            c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            c.hide(WindowInsetsCompat.Type.systemBars());
        } else {
            WindowCompat.setDecorFitsSystemWindows(getWindow(), true);
            c.show(WindowInsetsCompat.Type.systemBars());
        }
        applyOrientation(kids);
    }

    void applyOrientation() { applyOrientation(isLocked()); }

    /* הכיוון שסבא בחר נשמר ונשאר; אם לא בחר – במצב ילדים לאורך, ובמצב רגיל מסתובב */
    void applyOrientation(boolean kids) {
        String m = getSharedPreferences("lomdot", Context.MODE_PRIVATE).getString("orient", "");
        if ("landscape".equals(m)) setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
        else if ("portrait".equals(m)) setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_PORTRAIT);
        else setRequestedOrientation(kids ? ActivityInfo.SCREEN_ORIENTATION_PORTRAIT : ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
    }
}
