const partnersContent = {
  hero: {
    titleStart: "Our ",
    titleHighlight: "Partners",
    titleEnd: "",
    subtitle: "We collaborate with industry leaders to deliver the best solutions",
  },
  partners: [
    { name: "Microsoft", logo: "https://img.logos-world.net/wp-content/uploads/2020/09/Microsoft-Logo.png" },
    { name: "Cisco", logo: "https://1000logos.net/wp-content/uploads/2016/11/Cisco-logo.png" },
    { name: "Dell", logo: "https://1000logos.net/wp-content/uploads/2017/06/Dell-Logo.png" },
    { name: "HP", logo: "https://1000logos.net/wp-content/uploads/2017/02/HP-Logo.png" },
  ],
  collaborations: {
    title: "Strategic Collaborations",
    description:
      "Our partnerships with leading technology providers enable us to offer cutting-edge solutions and maintain the highest standards of service quality. Together, we drive innovation and deliver exceptional value to our clients.",
  },
};

export type PartnersContent = typeof partnersContent;
export default partnersContent;
