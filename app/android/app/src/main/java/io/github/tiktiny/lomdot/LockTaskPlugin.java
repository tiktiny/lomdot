package io.github.tiktiny.lomdot;

import android.app.Activity;
import android.app.ActivityManager;
import android.content.Context;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/* מצב ילדים: נעילת הטאבלט על הלומדה בלבד (הצמדת אפליקציה) */
@CapacitorPlugin(name = "LockTask")
public class LockTaskPlugin extends Plugin {

    @PluginMethod
    public void start(PluginCall call) {
        Activity a = getActivity();
        a.runOnUiThread(() -> {
            try { a.startLockTask(); if (a instanceof MainActivity) ((MainActivity) a).applyKidsMode(true); call.resolve(); }
            catch (Exception e) { call.reject("lock failed"); }
        });
    }

    @PluginMethod
    public void stop(PluginCall call) {
        Activity a = getActivity();
        a.runOnUiThread(() -> {
            try { a.stopLockTask(); if (a instanceof MainActivity) ((MainActivity) a).applyKidsMode(false); call.resolve(); }
            catch (Exception e) { call.reject("unlock failed"); }
        });
    }

    /* לאורך או לרוחב: נשמר בטאבלט, ונשאר כך עד שבוחרים אחרת (portrait / landscape / auto) */
    @PluginMethod
    public void orient(PluginCall call) {
        String m = call.getString("mode", "auto");
        Activity a = getActivity();
        a.getSharedPreferences("lomdot", Context.MODE_PRIVATE).edit().putString("orient", m).apply();
        a.runOnUiThread(() -> {
            if (a instanceof MainActivity) ((MainActivity) a).applyOrientation();
            call.resolve();
        });
    }

    @PluginMethod
    public void status(PluginCall call) {
        ActivityManager am = (ActivityManager) getContext().getSystemService(Context.ACTIVITY_SERVICE);
        JSObject r = new JSObject();
        r.put("locked", am != null && am.getLockTaskModeState() != ActivityManager.LOCK_TASK_MODE_NONE);
        call.resolve(r);
    }
}
