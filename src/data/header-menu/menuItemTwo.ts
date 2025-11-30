// Define menu data
interface MenuItem {
  title: string;
  href: string;
  subItems?: MenuItem[];
  static?: boolean;
}

const menuItemsTwo: MenuItem[] = [
  {
    title: "Home",
    href: "#",
    static: true,
  },
  {
    title: "Projects",
    href: "#",
    static: true,
    subItems: [{ title: "Webgl Showcase", href: "/portfolio-webgl-showcase" }],
  },
  {
    title: "Blog",
    href: "#",
    static: false,
    subItems: [{ title: "Blog Grid", href: "/blog-grid-light" }],
  },
  {
    title: "Contact",
    href: "#",
    static: false,
    subItems: [
      { title: "Contact Me", href: "/contact-me-light" },
      { title: "Contact Us", href: "/contact-us-light" },
      { title: "Get In Touch", href: "/contact" },
    ],
  },
];

export default menuItemsTwo;
