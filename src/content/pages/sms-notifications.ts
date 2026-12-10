const smsNotificationsContent = {
  hero: {
    badgeLabel: "Documentation",
    title: "SMS Notification Management",
    subtitle:
      "Learn how to enable, disable, or update your SMS notifications for Asuit ERP. Stay informed about new orders and important updates directly on your mobile device.",
    documentationButtonLabel: "View Full Documentation",
    documentationUrl: "/Manage-SMS-Notifications.pdf",
  },
  features: {
    title: "SMS Notification Features",
    items: [
      {
        title: "Real-Time Alerts",
        description:
          "Receive instant SMS notifications when new customer orders are placed in your Asuit ERP system.",
      },
      {
        title: "Easy Configuration",
        description:
          "Update your phone number or notification preferences at any time through your account settings.",
      },
      {
        title: "Privacy Control",
        description:
          "Opt out anytime by replying STOP to any message or through your notification settings.",
      },
    ],
  },
  howItWorks: {
    title: "How to Manage Your SMS Notifications",
    steps: [
      {
        title: "Enable Notifications",
        description:
          "Navigate to your Asuit ERP settings and enter your phone number to start receiving SMS alerts for new orders.",
      },
      {
        title: "Update Your Phone Number",
        description:
          "Change your registered phone number at any time through the notification settings page in your account.",
      },
      {
        title: "Disable Notifications",
        description:
          'Opt out by clicking "Disable SMS Notifications" in your settings, or simply reply STOP to any SMS message you receive.',
      },
      {
        title: "Re-enable Anytime",
        description:
          "Changed your mind? Re-enable SMS notifications by visiting the settings page or through your ERP dashboard.",
      },
    ],
  },
  cta: {
    title: "Need More Information?",
    description:
      "Download our complete SMS notification management guide for detailed instructions and FAQs.",
    pdfButtonLabel: "Download PDF Guide",
    pdfUrl: "/Manage-SMS-Notifications.pdf",
    contactButtonLabel: "Contact Support",
    contactHref: "/contact",
    disclaimerText:
      "By enabling SMS notifications, you agree to receive text messages from Asuit ERP. Message and data rates may apply. Reply STOP to opt out at any time.",
  },
};

export type SmsNotificationsContent = typeof smsNotificationsContent;
export default smsNotificationsContent;
