// Edit everything on the card from this one file.
// The date stays hidden behind the scratch card until a guest scratches it off.
// Any text field left as "" is simply not shown on the card.
export const engagement = {
  // Leave as "" to hide the invocation line at the top.
  invocation: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
  eventName: "Engagement",

  bride: {
    first: "Safnaz",
    full: "Fathima Safnaz", // shown only on the bride card; falls back to the first name
    parents: "", // e.g. "D/O. Mr. & Mrs. ..."
  },
  groom: {
    first: "Nihal",
    full: "Mohammed Nihal",
    parents: "", // e.g. "S/O. Mr. & Mrs. ..."
  },

  // Used by the countdown (India time).
  start: "2026-12-27T11:30:00+05:30",
  dateText: "Sunday, 27 December 2026",
  timeText: "11:30 am onwards",

  venue: {
    name: "BMR Garden & Resort",
    address: "2nd Block, near Eidgah Masjid, Katipalla, Soorinje, Mangaluru, Karnataka 575030",
    mapUrl: "https://maps.app.goo.gl/DcgfampRqJcHXNjD6",
    // What the embedded map searches for (taken from the Google Maps link).
    mapQuery:
      "2nd Block, BMR Garden & Resort, Road, near Eidgah Masjid, Katipalla, Soorinje, Mangaluru, Karnataka 575030",
  },

  invitation:
    "With joy in our hearts and gratitude to the Almighty, we request the pleasure of your company as our families come together to celebrate the engagement of our beloved children.",
  hosts: "", // e.g. "The ... & ... families"

  blessing: {
    arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    text: "Ya Allah, grant us from among our spouses and offspring comfort to our eyes, and make us an example for the righteous.",
    source: "Surah Al-Furqan (25:74)",
  },

  // The "For any queries" page only appears when a phone number is filled in.
  contact: {
    name: "",
    role: "", // e.g. "Father of the bride"
    phone: "", // e.g. "+919876543210"
  },
}
