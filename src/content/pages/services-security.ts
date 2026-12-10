const servicesSecurityContent = {
  hero: {
    titleStart: "IT Security",
    titleHighlight: "Solutions",
    subtitle:
      "Comprehensive cybersecurity solutions to protect your business from evolving threats. Safeguard your data, systems, and reputation.",
    ctaLabel: "Secure Your Business",
    ctaHref: "/contact",
  },
  services: {
    titleStart: "Security",
    titleHighlight: "Services",
    subtitle:
      "Multi-layered protection that helps reduce risk. Outcomes depend on scope, and no service prevents every incident.",
    items: [
      {
        title: "Network Security",
        description:
          "Advanced firewalls, intrusion detection systems, and network segmentation to protect your infrastructure from unauthorized access and attacks.",
      },
      {
        title: "Endpoint Protection",
        description:
          "Comprehensive security for all devices including antivirus, anti-malware, and device encryption to prevent data breaches.",
      },
      {
        title: "Security Monitoring",
        description:
          "Threat monitoring and incident support. Coverage hours, tooling, and response scope are defined in the engagement. This is not a claim of a continuously staffed 24/7 security operations center.",
      },
      {
        title: "Vulnerability Management",
        description:
          "Security assessments, penetration testing, and vulnerability scanning within a written scope. A test does not guarantee that every weakness will be found.",
      },
    ],
  },
  additionalSolutions: {
    items: [
      {
        title: "Email Security",
        description:
          "Protection against phishing, spam, and email-borne threats with advanced filtering.",
      },
      {
        title: "Data Encryption",
        description:
          "End-to-end encryption for data at rest and in transit to help protect confidentiality.",
      },
      {
        title: "Access Management",
        description: "Identity and access management (IAM) with multi-factor authentication.",
      },
      {
        title: "Security Training",
        description: "Employee cybersecurity awareness training to reduce human error risks.",
      },
      {
        title: "Incident Response",
        description: "Rapid response and recovery procedures for security incidents.",
      },
      {
        title: "Compliance Support",
        description:
          "Technology and security services designed to help clients address applicable requirements such as GDPR, HIPAA, and PCI DSS, where those requirements apply to the client's environment and scope. This is support, not a certification.",
      },
    ],
  },
  approach: {
    titleStart: "Our Security",
    titleHighlight: "Approach",
    items: [
      {
        title: "Prevention",
        description: "Measures that help reduce the chance of a security incident",
      },
      {
        title: "Detection",
        description: "Advanced monitoring to identify threats as quickly as possible",
      },
      {
        title: "Response",
        description: "Rapid incident response to minimize impact and contain threats",
      },
      { title: "Recovery", description: "Efficient recovery processes to restore normal operations" },
      {
        title: "Improvement",
        description: "Continuous assessment and improvement of security posture",
      },
    ],
  },
  whySecurityMatters: {
    title: "Why Security Matters",
    reasons: [
      {
        title: "Protect Your Reputation",
        description:
          "Data breaches can damage customer trust. Security work is meant to help reduce that risk. It does not guarantee that every incident will be prevented.",
      },
      {
        title: "Avoid Financial Loss",
        description:
          "Cyberattacks cost businesses millions in recovery, fines, and lost revenue. Invest in prevention.",
      },
      {
        title: "Meet Compliance",
        description:
          "Many industries require specific security standards. We help you meet and maintain compliance.",
      },
      {
        title: "Business Continuity",
        description:
          "Security practices help reduce disruption from cyber threats. They do not guarantee uninterrupted operations.",
      },
    ],
  },
  cta: {
    title: "Get a Free Security Assessment",
    subtitle:
      "Discover your vulnerabilities and get expert recommendations to improve your security posture",
    buttonLabel: "Request Assessment",
    buttonHref: "/contact",
  },
};

export type ServicesSecurityContent = typeof servicesSecurityContent;
export default servicesSecurityContent;
