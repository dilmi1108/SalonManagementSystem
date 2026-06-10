/**
 * Helper to resolve the correct URL for service images.
 * Prepends the backend URL for uploaded local files.
 */
export function getImageUrl(url: string | null | undefined): string {
  if (!url) return '/logo.png';
  if (url.startsWith('http') || url.startsWith('data:')) {
    return url;
  }
  if (url.startsWith('/uploads')) {
    return `http://localhost:8080${url}`;
  }
  return url; // for local public/assets
}

interface AppointmentDetails {
  date: string;
  timeSlot: string;
  title: string;
  description: string;
}

/**
 * Generates an Add to Google Calendar link template.
 * Expects timeSlot in format "HH:MM AM - HH:MM PM" (e.g. "09:00 AM - 10:00 AM").
 */
export function getGoogleCalendarLink(appointment: AppointmentDetails): string {
  try {
    const parts = appointment.timeSlot.split(' - ');
    const startTimeStr = parts[0];
    const endTimeStr = parts[1];

    const parseTimeTo24h = (timeStr: string) => {
      const [time, modifier] = timeStr.split(' ');
      let [hours, minutes] = time.split(':');
      if (hours === '12') {
        hours = '00';
      }
      if (modifier === 'PM') {
        hours = (parseInt(hours, 10) + 12).toString();
      }
      return `${hours.padStart(2, '0')}${minutes.padStart(2, '0')}00`;
    };

    const startFormatted = parseTimeTo24h(startTimeStr);
    const endFormatted = parseTimeTo24h(endTimeStr);
    
    // Convert YYYY-MM-DD to YYYYMMDD
    const dateFormatted = appointment.date.replace(/-/g, '');

    const startISO = `${dateFormatted}T${startFormatted}`;
    const endISO = `${dateFormatted}T${endFormatted}`;

    const details = encodeURIComponent(appointment.description);
    const title = encodeURIComponent(appointment.title);
    const location = encodeURIComponent("123 Inner Flower Road, Colombo 03, Sri Lanka");

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startISO}/${endISO}&details=${details}&location=${location}`;
  } catch (err) {
    console.error('Error generating Google Calendar URL:', err);
    // Return standard search link as a safe fallback
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(appointment.title)}`;
  }
}
