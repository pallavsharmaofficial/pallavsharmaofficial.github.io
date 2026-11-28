package com.ezymind.clear17;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Shows the daily reminder, and puts the alarms back after the phone restarts. */
public class ReminderReceiver extends BroadcastReceiver {
    private static final String CHANNEL = "daily";
    private static final String[] TITLES = {
        "See the trap clearly", "Map your triggers, clear your space", "Quit Day: the first free day", "Riding the wave",
        "Sleep, dreams and caffeine", "The feeling underneath", "One week: your body is changing", "Rewire the routines",
        "Friends, parties and saying no", "Stress without smoke", "The \"just one\" trap", "Boredom and the reward menu",
        "Who you are now", "Two weeks: breath and circulation", "Your plan for the hard days", "The people around you", "Free: day seventeen"
    };

    @Override
    public void onReceive(Context c, Intent i) {
        if (Intent.ACTION_BOOT_COMPLETED.equals(i.getAction())) { Reminders.schedule(c); return; }
        if (!Reminders.prefs(c).getBoolean("on", false)) return;
        int day = Reminders.day(c);
        if (day < 1) return;
        boolean morning = "morning".equals(i.getStringExtra("kind"));
        String title, text, hash;
        if (day > 17) {
            title = "Still free";
            text = morning ? "Cravings now are short and weak. Craving SOS is one tap away." : "Repeat a favourite session tonight to keep it strong.";
            hash = morning ? "progress" : "journey";
        } else if (morning) {
            title = "Day " + day + " of 17: " + TITLES[day - 1];
            text = day == 3 ? "Quit Day. Not one puff from today. Your lesson is ready." : "Your 3-minute lesson and today's tasks are ready.";
            hash = "day-" + day;
        } else {
            title = "Tonight's session is ready";
            text = "Day " + day + ": about 12 minutes, lying down, then sleep.";
            hash = "day-" + day;
        }

        NotificationManager nm = c.getSystemService(NotificationManager.class);
        nm.createNotificationChannel(new NotificationChannel(CHANNEL, "Daily reminders", NotificationManager.IMPORTANCE_DEFAULT));
        Intent open = new Intent(c, MainActivity.class).putExtra("hash", hash).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent pi = PendingIntent.getActivity(c, morning ? 11 : 12, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        Notification n = new Notification.Builder(c, CHANNEL)
            .setSmallIcon(R.drawable.ic_notify)
            .setColor(0xFF0D7765)
            .setContentTitle(title)
            .setContentText(text)
            .setStyle(new Notification.BigTextStyle().bigText(text))
            .setContentIntent(pi)
            .setAutoCancel(true)
            .build();
        try { nm.notify(morning ? 1 : 2, n); } catch (SecurityException ignored) {}
    }
}
