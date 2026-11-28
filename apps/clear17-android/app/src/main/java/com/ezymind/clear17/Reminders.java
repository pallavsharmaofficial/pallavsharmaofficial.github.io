package com.ezymind.clear17;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;

import java.util.Calendar;

/** Two inexact daily alarms: a morning lesson nudge and an evening session nudge. Inexact needs no special permission. */
final class Reminders {
    private static final String PREFS = "reminders";

    static void save(Context c, String morning, String evening, String startDate) {
        prefs(c).edit().putBoolean("on", true).putString("m", morning).putString("e", evening).putString("start", startDate).apply();
    }

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE); }

    static void schedule(Context c) {
        SharedPreferences p = prefs(c);
        if (!p.getBoolean("on", false)) return;
        set(c, 1, "morning", p.getString("m", "08:00"));
        set(c, 2, "evening", p.getString("e", "21:30"));
    }

    static void cancel(Context c) {
        prefs(c).edit().putBoolean("on", false).apply();
        AlarmManager am = c.getSystemService(AlarmManager.class);
        am.cancel(pending(c, 1, "morning"));
        am.cancel(pending(c, 2, "evening"));
    }

    private static void set(Context c, int code, String kind, String hhmm) {
        int h = 8, m = 0;
        try { String[] parts = hhmm.split(":"); h = Integer.parseInt(parts[0]); m = Integer.parseInt(parts[1]); } catch (Exception ignored) {}
        Calendar t = Calendar.getInstance();
        t.set(Calendar.HOUR_OF_DAY, h); t.set(Calendar.MINUTE, m); t.set(Calendar.SECOND, 0); t.set(Calendar.MILLISECOND, 0);
        if (t.getTimeInMillis() <= System.currentTimeMillis()) t.add(Calendar.DAY_OF_YEAR, 1);
        AlarmManager am = c.getSystemService(AlarmManager.class);
        am.setInexactRepeating(AlarmManager.RTC_WAKEUP, t.getTimeInMillis(), AlarmManager.INTERVAL_DAY, pending(c, code, kind));
    }

    private static PendingIntent pending(Context c, int code, String kind) {
        Intent i = new Intent(c, ReminderReceiver.class).putExtra("kind", kind);
        return PendingIntent.getBroadcast(c, code, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    /** Program day for today, 1-17, or 0 before start / 18+ after the end. */
    static int day(Context c) {
        String s = prefs(c).getString("start", null);
        if (s == null) return 0;
        try {
            String[] p = s.split("-");
            Calendar start = Calendar.getInstance();
            start.set(Integer.parseInt(p[0]), Integer.parseInt(p[1]) - 1, Integer.parseInt(p[2]), 0, 0, 0);
            start.set(Calendar.MILLISECOND, 0);
            long diff = System.currentTimeMillis() - start.getTimeInMillis();
            return diff < 0 ? 0 : (int) (diff / 86400000L) + 1;
        } catch (Exception e) { return 0; }
    }

    private Reminders() {}
}
