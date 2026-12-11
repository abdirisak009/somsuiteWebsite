const chatContent = {
  /** Turn off to remove the chat button from the website. */
  showChat: true,
  bubbleTitle: "Hi, How can I help you?",
  bubbleHint: "Click the chat button to start",
  windowTitle: "Support Chat",
  windowStatus: "Online • Ready to help",
  greetingText: "Hi, How can I help you? If you need to speak with a human agent, just let me know!",
  replyText:
    "Thanks for your message. Use the button below to reach us on our contact page—we'll get back to you there.",
  humanReplyText:
    "We can connect you with our team. Use the button below to open our contact page and send a message.",
  contactButtonLabel: "Go to contact",
  contactButtonHref: "/contact",
  inputPlaceholder: "Type your message...",
  footnote: "For detailed help, use our contact page",
};

export type ChatContent = typeof chatContent;
export default chatContent;
