const smsNotificationsEnableContent = {
  hero: {
    badgeLabel: "Documentation",
    title: "SMS Notifications for ERP Users",
    subtitle:
      "Enable SMS notifications to receive instant alerts when new customer orders are created in Asuit ERP. Stay informed and respond to orders faster.",
    documentationButtonLabel: "View Full Documentation",
    documentationUrl: "/SMS-Notifications.pdf",
  },
  about: {
    title: "About SMS Notifications",
    introText:
      "This service sends SMS notifications to registered ERP users (store owners or authorized staff) when new customer orders are created in the system.",
    points: [
      "SMS notifications are opt-in only",
      "Messages are transactional and system-generated (order alerts only)",
      "Users can disable SMS notifications at any time from within the ERP settings or by replying STOP",
      "Message frequency depends on order volume",
      "Message and data rates may apply",
    ],
  },
  keyFeatures: {
    title: "Key Features",
    items: [
      {
        title: "Opt-In Only",
        description:
          "SMS notifications are completely voluntary. You choose whether to receive order alerts.",
      },
      {
        title: "Transactional Alerts",
        description:
          "Messages are system-generated order notifications only—no marketing or promotional content.",
      },
      {
        title: "Easy Opt-Out",
        description:
          "Disable notifications anytime from ERP settings or by replying STOP to any message.",
      },
      {
        title: "Standard Rates Apply",
        description:
          "Message and data rates may apply based on your mobile carrier plan.",
      },
    ],
  },
  consent: {
    title: "Consent & Agreement",
    introText: "By enabling SMS notifications, you acknowledge that:",
    points: [
      "You are opting in to receive SMS notifications for order alerts",
      "You can opt out at any time from ERP settings or by replying STOP",
      "Message and data rates may apply",
      "Message frequency depends on order volume",
    ],
  },
  cta: {
    title: "Ready to Get Started?",
    description:
      "Download our complete guide to learn how to enable SMS notifications in your Asuit ERP account.",
    pdfButtonLabel: "Download PDF Guide",
    pdfUrl: "/SMS-Notifications.pdf",
    contactButtonLabel: "Contact Support",
    contactHref: "/contact",
    copyrightText: "© 2024 Asuit ERP. All rights reserved.",
  },
};

export type SmsNotificationsEnableContent = typeof smsNotificationsEnableContent;
export default smsNotificationsEnableContent;
