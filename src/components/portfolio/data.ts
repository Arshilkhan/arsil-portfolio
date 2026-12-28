import {
    SiPython,
    SiCplusplus,
    SiPhp,
    SiJavascript,
    SiTensorflow,
    SiPytorch,
    SiScikitlearn,
    SiOpencv,
    SiEspressif,
    SiLaravel,
    SiHtml5,
    SiCss,
    SiPostgresql,
    SiGit,
    SiGithub,
    SiJupyter,
    SiGooglecolab,
    SiReact,
    SiTypescript,
    SiNodedotjs,
    SiNumpy,
    SiSupabase,
    SiCloudflare,
    SiVite,
    SiMysql,
    SiGithubactions,
    SiVercel,
    SiTailwindcss,
} from "react-icons/si";
import { FaJava, FaDatabase, FaBrain, FaWifi, FaCode, FaTools, FaNetworkWired } from "react-icons/fa";
import { TbBinaryTree, TbCpu } from "react-icons/tb";
import type { IconType } from "react-icons";

export const NAV_LINKS = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    // { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
];

export const SKILL_GROUPS: {
    title: string;
    icon: IconType;
    accent: "primary" | "secondary" | "accent";
    skills: string[];
}[] = [
        {
            title: "Programming",
            icon: FaCode,
            accent: "primary",
            skills: ["Python", "C++", "Java", "PHP", "JavaScript", "SQL"],
        },
        {
            title: "Machine Learning",
            icon: FaBrain,
            accent: "secondary",
            skills: [
                "TensorFlow",
                "PyTorch",
                "Scikit-Learn",
                "CNN",
                "Transformers",
                "Transfer Learning",
                "Activity Recognition",
                "Classification",
            ],
        },
        {
            title: "Computer Vision",
            icon: TbCpu,
            accent: "accent",
            skills: ["OpenCV", "Image Processing", "Object Detection", "Feature Extraction"],
        },
        {
            title: "Wireless AI",
            icon: FaWifi,
            accent: "secondary",
            skills: [
                "WiFi CSI",
                "ESP32",
                "Signal Processing",
                "Indoor Positioning",
                "Activity Recognition",
            ],
        },
        {
            title: "Web Development",
            icon: TbBinaryTree,
            accent: "primary",
            skills: ["Laravel", "PHP", "HTML", "CSS", "JavaScript", "PostgreSQL"],
        },
        {
            title: "Tools",
            icon: FaTools,
            accent: "accent",
            skills: [
                "Git",
                "GitHub",
                "VS Code",
                "Jupyter Notebook",
                "Google Colab",
                "Laragon",
                "ESP-IDF",
            ],
        },

        {
            title: "Backend & APIs",
            icon: FaDatabase,
            accent: "secondary",
            skills: [
                "Node.js",
                "REST APIs",
                "API Integration",
                "Laravel",
                "OAuth 2.0",
                "Authentication",
                "Google Drive API",
                "Resend API",
                "Gemini API",
            ],
        },
        {
            title: "Databases & Backend Services",
            icon: FaDatabase,
            accent: "primary",
            skills: [
                "Supabase",
                "PostgreSQL",
                "SQL",
                "Supabase Auth",
                "Row Level Security",
                "Database Triggers",
                "Database Functions",
                "Schema Migrations",
            ],
        },
        {
            title: "Deployment & Infrastructure",
            icon: FaTools,
            accent: "accent",
            skills: [
                "Vercel",
                "Cloudflare",
                "Git",
                "GitHub",
                "Production Deployments",
                "Preview Deployments",
                "Environment Variables",
                "Custom Domains",
                "DNS Configuration",
                "HTTPS / SSL",
            ],
        },

    ];

export type ProjectSection = {
    /** Screenshot served from /public. */
    image: string;
    title: string;
    body: string;
};

export type Project = {
    /** URL segment of the project's page, /projects/<slug>. */
    slug: string;
    category: "fullstack" | "ml";
    title: string;
    tag: string;
    description: string;
    features: string[];
    tech: string[];
    /** Longer introduction shown at the top of the project page. */
    overview?: string;
    /** Screenshots with an explanation each; the first is the card's cover. */
    sections?: ProjectSection[];
    /** A short caveat shown on the project page, for example about demo data. */
    note?: string;
};

export const PROJECTS: Project[] = [
    // Full-stack projects
    {
        slug: "abjad-erp",
        category: "fullstack",
        title: "Abjad ERP",
        tag: "Enterprise Application",
        description:
            "A full-stack ERP platform for managing business operations, including invoices, quotations, challans, customers, products, inventory, purchases, payments, and reports. Developed with database-backed workflows, role-based access, and separate development and production environments.",
        overview:
            "Abjad ERP runs the day-to-day paperwork of an engineering manufacturer: every quotation, proforma, tax invoice, delivery challan and credit note, the payments received against them, and the stock they move. Business rules live in PostgreSQL itself. Triggers compute line and document totals, GST splits, financial years and document numbers, and payments are allocated to invoices inside the database, so the numbers stay correct no matter which screen or import changed them.",
        note: "Screenshots are from a test copy with made-up customers and figures.",
        features: [
            "Invoice & Challan Management",
            "Inventory Management",
            "Customer & Product Management",
            "Role-Based Access",
            "Database Integration",
            "Dev & Production Environments",
        ],
        tech: [
            "React",
            "TypeScript",
            "Supabase",
            "PostgreSQL",
            "Vercel",
            "REST APIs",
            "Supabase Auth",
            "Row Level Security",
            "Database Migrations",
            "Google Drive API",
            "OAuth 2.0",
            "Resend API",
            "Gemini API",
            "Environment Variables",
            "Git",
            "GitHub",
        ],
        sections: [
            {
                image: "/projects/abjad-erp-dashboard.jpg",
                title: "Dashboard",
                body: "A live snapshot for the owner: today's and this month's sales, money still owed by customers, inventory value at purchase price, and quotations waiting for a reply. The chart totals tax invoices for each month of the April–March financial year, and the list on the right shows what has to be delivered next and what is already late.",
            },
            {
                image: "/projects/abjad-erp-invoices.jpg",
                title: "Tax invoices",
                body: "Invoices are grouped into a folder per customer and filtered by financial year, so a year's billing for one company is a single click away. A whole month's invoices can be downloaded as one ZIP of PDFs. Invoice numbers are assigned inside the database transaction, so two people saving at the same moment still get consecutive numbers.",
            },
            {
                image: "/projects/abjad-erp-invoice-document.jpg",
                title: "Invoice document",
                body: "Every invoice opens as the printed document the customer receives, with buyer and company GST details, line items, CGST and SGST or IGST, and the rounded total. From here it can be edited, duplicated, cancelled or downloaded as a PDF, and separate tabs hold rejected items and the invoice's history.",
            },
            {
                image: "/projects/abjad-erp-quotations.jpg",
                title: "Quotations",
                body: "Quotations use the same form and the same GST and discount calculations as invoices, so a price is worked out the same way at every stage. They are filed in a folder per customer, and a sent quotation counts as pending on the dashboard until the customer replies.",
            },
            {
                image: "/projects/abjad-erp-challans.jpg",
                title: "Delivery challans",
                body: "Challans record the goods that leave the workshop, with the transporter, the reason for movement and the customer's PO number. They carry quantities but no prices, and are filed in a folder per customer like invoices and quotations.",
            },
            {
                image: "/projects/abjad-erp-notes.jpg",
                title: "Credit & debit notes",
                body: "Corrections after an invoice has gone out, such as goods rejected on inspection or a rate difference, are raised as credit or debit notes. They have their own number series for each financial year and are taken into account in the sales and GST reports.",
            },
            {
                image: "/projects/abjad-erp-payments.jpg",
                title: "Payments",
                body: "Receipts are recorded per customer by bank transfer, UPI or cheque and allocated against one or more invoices. Database triggers check that an allocation never exceeds the payment or the invoice balance, then update each invoice to partly paid or paid.",
            },
            {
                image: "/projects/abjad-erp-customers.jpg",
                title: "Customers",
                body: "The customer directory holds contacts, GSTIN, state and credit limit. Each document keeps its own copy of the customer's details, so editing a customer never changes an old invoice.",
            },
            {
                image: "/projects/abjad-erp-inventory.jpg",
                title: "Inventory",
                body: "Stock on hand for every product, lowest first, with minimum and maximum levels, value at purchase price and out-of-stock, low and in-stock flags. Manual adjustments lock the product row and write a stock movement in the same transaction, so concurrent edits can't lose an update and every change is traceable.",
            },
            {
                image: "/projects/abjad-erp-purchases.jpg",
                title: "Purchases",
                body: "Purchase orders to vendors, with the expected delivery date and a status from draft to received. Vendors have their own directory with GST and contact details, and a new vendor can be added while writing an order.",
            },
            {
                image: "/projects/abjad-erp-deliverables.jpg",
                title: "Deliverables",
                body: "What has been promised to which customer, and by when. Open work is grouped into overdue, today, tomorrow, this week and later, and a summary is emailed every morning so nothing depends on someone opening the app.",
            },
            {
                image: "/projects/abjad-erp-reports.jpg",
                title: "Reports",
                body: "Sales, GST, receivables, stock and purchases for any period: a sales register, GSTR-1 data, customer ledgers, outstanding and ageing, collections and stock movement. Every report can be exported to CSV or XLSX or printed.",
            },
        ],
    },
    {
        slug: "pulse-crm",
        category: "fullstack",
        title: "Pulse CRM",
        tag: "SaaS Application",
        description:
            "A multi-practice CRM for chartered accountants who file GST returns. It tracks which return is due for which client, whether their documents have arrived, notices they have received and the fees they owe, with per-module staff access enforced by Postgres row-level security.",
        overview:
            "Pulse CRM is built for chartered accountancy practices that file GST returns for their clients. One installation serves many practices, and each practice only ever sees its own clients. Admins give each staff member no access, view-only or edit access per module, and that rule is enforced three times: by row-level security in Postgres, in the UI, and again in the API layer. The CRM never connects to the GST portal; staff record filing statuses by hand after filing.",
        note: "Screenshots are from the demo mode, which runs on mock data with no backend.",
        features: [
            "GST Compliance Tracking",
            "Kanban & Calendar Views",
            "Billing & Ageing",
            "Notice Management",
            "Per-module Staff Access",
            "Multi-tenant Practices",
        ],
        tech: [
            "React",
            "TypeScript",
            "Vite",
            "Supabase",
            "PostgreSQL",
            "Supabase Auth",
            "Row Level Security",
            "Supabase Realtime",
            "Edge Functions",
            "Vitest",
            "Playwright",
            "Git",
            "GitHub",
        ],
        sections: [
            {
                image: "/projects/crm-dashboard.jpg",
                title: "Dashboard",
                body: "What needs attention today: returns due in the next seven days, overdue filings, clients whose documents are late, notices awaiting a reply and fees outstanding. Each figure links to the filtered list behind it, and the view switches between the whole practice and only the work assigned to you.",
            },
            {
                image: "/projects/crm-compliance-board.jpg",
                title: "Compliance board",
                body: "Every GST filing (GSTR-1, GSTR-3B, CMP-08 and others) moves across a board from documents pending to filed. Cards show the client, the period, the due date and who is responsible, and overdue work is flagged in red. The same filings are available as a list or as a grid by client.",
            },
            {
                image: "/projects/crm-grid.jpg",
                title: "Filings by client",
                body: "The same filings as a grid, with a row per client and a column per return. It answers the month-end question at a glance: which clients are finished, and what is still holding up the others.",
            },
            {
                image: "/projects/crm-documents.jpg",
                title: "Documents",
                body: "Each month's document checklist for each client, showing how many items have arrived, when they were due and when the last reminder went out. Requests can be created for one client or for all of them at once.",
            },
            {
                image: "/projects/crm-client.jpg",
                title: "Client record",
                body: "One page per client with their GSTIN, registration type, fee plan and assigned staff member, plus tabs for filings, documents, billing, notices, contacts, activities and tasks. Actions such as requesting documents, raising an invoice or logging a call start from here.",
            },
            {
                image: "/projects/crm-notices.jpg",
                title: "Notices",
                body: "GST notices clients have received, with the form, reference number, reply-by date, status and the person handling each one. The time left is shown next to the date, and it stands out as the deadline gets close.",
            },
            {
                image: "/projects/crm-enquiries.jpg",
                title: "Enquiries",
                body: "Prospective clients on a board, from the first call to onboarding. Each card shows the service they asked about, where the enquiry came from and the fee quoted.",
            },
            {
                image: "/projects/crm-billing.jpg",
                title: "Billing",
                body: "The practice's own invoices to its clients, with payments and a dues and ageing view. Invoices can be generated in bulk from each client's fee plan, and balances and overdue status are calculated from the payments recorded against them.",
            },
            {
                image: "/projects/crm-calendar.jpg",
                title: "Calendar",
                body: "Meetings, tasks, reminders, filing due dates and notice reply dates on one calendar, with month, week and day views. Each kind of entry can be toggled on or off, and items are rescheduled by dragging them to another day.",
            },
            {
                image: "/projects/crm-reminders.jpg",
                title: "Reminders",
                body: "Open notices get reminders seven, three and one day before the reply is due, and staff can add their own. Reminders missed while the app was closed are collected here instead of being lost.",
            },
            {
                image: "/projects/crm-reports.jpg",
                title: "Reports",
                body: "Filing status by month: what was filed on time, filed late or is still open, for the whole practice or one staff member. Other reports cover overdue filings, pending documents, notices, fee ageing and staff workload, and each one can be exported to CSV.",
            },
            {
                image: "/projects/crm-staff-access.jpg",
                title: "Staff & access",
                body: "Admins invite staff by email and set each module to none, view or view & edit. Invited, active and deactivated people are listed with their access level. There is no public sign-up: everyone joins through an invitation.",
            },
        ],
    },
    {
        slug: "pms",
        category: "fullstack",
        title: "PMS",
        tag: "Project & Attendance Management",
        description:
            "A project management and attendance app for teams. Work is planned on Kanban boards with assignees, priorities and comments, and the same app handles clocking in and out, leave, approvals and login history, with access set by role.",
        overview:
            "PMS brings two things a small company usually keeps in separate tools into one: the work, and the working day. Teams plan projects on a shared board and discuss each task where it lives. The same people clock in, take breaks and request leave there, and admins see attendance without collecting spreadsheets. Every page and server action checks the signed-in user's role and project membership on the server. There is no public sign-up: a super admin creates each account.",
        note: "Screenshots are from a demo copy with made-up people and projects.",
        features: [
            "Kanban Task Boards",
            "Attendance & Breaks",
            "Leave Approvals",
            "Clock-in Restrictions",
            "Login History",
            "Role-Based Access",
        ],
        tech: [
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Neon Postgres",
            "Drizzle ORM",
            "Clerk",
            "Server Actions",
            "Zod",
            "Vercel",
            "Git",
            "GitHub",
        ],
        sections: [
            {
                image: "/projects/pms-dashboard.jpg",
                title: "Dashboard",
                body: "The start of the day on one page: a clock with breaks and progress towards the daily target, then the person's open tasks, anything overdue, and how far each project has come.",
            },
            {
                image: "/projects/pms-board.jpg",
                title: "Task board",
                body: "Each project has a board with four columns, from To do to Done, and tasks move by drag and drop. Cards show priority, due date, assignee and the number of comments. Members and project settings sit below the board, so managing a project never means leaving it.",
            },
            {
                image: "/projects/pms-task.jpg",
                title: "Task details",
                body: "A task keeps its description, status, priority, assignee and due date next to its discussion. Only project members can be assigned to a task, and only they and admins can open it.",
            },
            {
                image: "/projects/pms-projects.jpg",
                title: "Projects",
                body: "All projects with their status, deadline, team size and progress. Admins see every project, and members see only the ones they have been added to.",
            },
            {
                image: "/projects/pms-attendance.jpg",
                title: "My attendance",
                body: "Everyone can check their own month: hours worked, late days and leave on a calendar, with a timesheet beside it. Days are marked present, half day, short or absent from the hours actually worked, so flexible hours and several shifts in a day both work.",
            },
            {
                image: "/projects/pms-team-attendance.jpg",
                title: "Team attendance",
                body: "Admins see who is clocked in right now, the day's entries for the whole team and a monthly summary, which exports to CSV.",
            },
            {
                image: "/projects/pms-corrections.jpg",
                title: "Corrections",
                body: "Admins can open one person's month and fix a missed or wrong entry. Every correction needs a reason and is written to a log, so the record shows what was changed and by whom.",
            },
            {
                image: "/projects/pms-leave-approvals.jpg",
                title: "Leave approvals",
                body: "Staff request full or half days of casual, sick, earned or unpaid leave. Admins approve or reject each request with an optional note, and approved leave shows up in the attendance calendar.",
            },
            {
                image: "/projects/pms-settings.jpg",
                title: "Clock-in rules",
                body: "Clocking in can be limited to the office network, to a radius around an office, or to a combination of the two. The server checks the request's IP address and the location shared by the browser, and people who work remotely can be exempted.",
            },
            {
                image: "/projects/pms-logins.jpg",
                title: "Login history",
                body: "Who is online now, and when each person signed in and out, with device, IP address and duration. Sessions left unused are closed after a set time and recorded at the last moment of activity.",
            },
            {
                image: "/projects/pms-team.jpg",
                title: "Team",
                body: "The super admin creates accounts, sets each person's access, resets passwords and disables people who leave while keeping their history.",
            },
        ],
    },
    {
        slug: "happy-fabric",
        category: "fullstack",
        title: "Happy Fabric",
        tag: "Business Website",
        description:
            "A modern website for a fabric business, featuring international and Indian textile brands, dedicated brand pages, and a structured fabric catalogue to help customers explore available collections.",
        overview:
            "A website for a men's fabric store in Mumbra, Thane. It lets customers browse the current range online before visiting: fabrics are organised by category, brand and collection, and each one has its own page with its composition and details. Enquiries go straight to the store over WhatsApp or phone, because availability and prices are confirmed in person.",
        features: [
            "Fabric Catalogue",
            "Brand-specific Pages",
            "Product Discovery",
            "Responsive Design",
            "Multi-brand Showcase",
        ],
        tech: [
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Vite",
            "Git",
            "GitHub",
            "Web Deployment",
            "Custom Domains",
            "DNS Configuration",
            "Responsive Design",
        ],
        sections: [
            {
                image: "/projects/happy-fabric-home.jpg",
                title: "Home",
                body: "A full-width hero introduces the store with two clear next steps: explore the catalogue or find the store. Call and WhatsApp buttons stay in the header on every page, since most customers get in touch from their phone.",
            },
            {
                image: "/projects/happy-fabric-collection.jpg",
                title: "The collection",
                body: "The home page breaks the range into the four kinds of cloth the store sells: premium shirting, premium suiting, linen, and trouser and bottom weights. Each links into the catalogue already filtered to that category.",
            },
            {
                image: "/projects/happy-fabric-edits.jpg",
                title: "Curated edits",
                body: "A darker band on the home page shows the cloth itself: summer and linen, everyday elegance, and wedding and occasion. Large close-up photographs let the texture do the selling.",
            },
            {
                image: "/projects/happy-fabric-experience.jpg",
                title: "In-store experience",
                body: "The home page also makes the case for a visit, because colour, texture and weight are hard to judge on a screen. A separate strip invites tailors and style professionals to browse or send an enquiry.",
            },
            {
                image: "/projects/happy-fabric-catalogue.jpg",
                title: "Catalogue",
                body: "A searchable catalogue of every fabric, filterable by category, brand and collection. Each card shows the mill, the fabric name and its composition, pattern and colour at a glance.",
            },
            {
                image: "/projects/happy-fabric-occasions.jpg",
                title: "Collections",
                body: "For customers who know the occasion but not the cloth, the range is also grouped by use: everyday, business and formal, wedding, summer, and premium. Each collection links to its fabrics in the catalogue.",
            },
            {
                image: "/projects/happy-fabric-fabric.jpg",
                title: "Fabric page",
                body: "Each fabric has its own page with its code, brand, category, collection, composition, colour, pattern and weave. Instead of a cart, the page offers an enquiry on WhatsApp with the fabric already named, or an enquiry form.",
            },
            {
                image: "/projects/happy-fabric-brands.jpg",
                title: "Brands",
                body: "The Indian and international mills the store stocks, such as Tessitura Monti, Soktas and Vercelly, each with its country of origin and a link to that brand's fabrics.",
            },
            {
                image: "/projects/happy-fabric-story.jpg",
                title: "Our story",
                body: "A short page on how the store thinks about choosing cloth, built around four steps: see, feel, understand and compare.",
            },
            {
                image: "/projects/happy-fabric-enquiry.jpg",
                title: "Visit & enquire",
                body: "The store's address, phone numbers and directions next to an enquiry form that asks what the customer is planning: the fabric, the garment and the quantity they need.",
            },
        ],
    },
    {
        slug: "gilpix-photography",
        category: "fullstack",
        title: "Gilpix Photography",
        tag: "Photography Portfolio",
        description:
            "A photography website project focused on showcasing wedding photography, presenting visual work through an engaging portfolio, and creating a polished online identity for the photography brand.",
        overview:
            "A website for a wedding photography and films studio, with a React front end and a Node.js and Express API serving the studio's stories, services and enquiries. The design is deliberately quiet, with large serif type and a warm palette, so the photographs carry the page.",
        note: "The photographs are stock images, used until the studio adds its own work.",
        features: [
            "Photography Portfolio",
            "Visual Storytelling",
            "Responsive Layout",
            "Brand Presentation",
        ],
        tech: [
            "React",
            "JavaScript",
            "Node.js",
            "REST APIs",
            "Full-Stack Development",
            "Responsive Design",
            "Git",
            "GitHub",
            "Web Hosting",
            "Custom Domains",
        ],
        sections: [
            {
                image: "/projects/gilpix-home.jpg",
                title: "Home",
                body: "A full-screen hero with the studio's name and promise, and two calls to action: view the wedding stories, or check whether the studio is free on your date.",
            },
            {
                image: "/projects/gilpix-approach.jpg",
                title: "Approach",
                body: "Further down the home page, the studio explains how it works: documenting the people, emotions and moments of the day rather than staging them, with a link to its full approach.",
            },
            {
                image: "/projects/gilpix-featured.jpg",
                title: "Featured stories",
                body: "Selected weddings on the home page, set on an uneven editorial grid so the page reads like a magazine spread and not a gallery of thumbnails.",
            },
            {
                image: "/projects/gilpix-film.jpg",
                title: "Wedding films",
                body: "Films get their own dark section, which sets them apart from the photographs and gives the featured film a large frame.",
            },
            {
                image: "/projects/gilpix-stories.jpg",
                title: "Wedding stories",
                body: "The portfolio, organised by couple rather than by photo. Each story shows the couple, the city, the year and a line about the day, in a staggered two-column layout. The stories are served by the Express API.",
            },
            {
                image: "/projects/gilpix-story.jpg",
                title: "A single story",
                body: "Each wedding has its own page that opens on the couple and the kind of ceremony, then walks through the day in chapters, one for each event.",
            },
            {
                image: "/projects/gilpix-chapter.jpg",
                title: "Story chapters",
                body: "Inside a story, each chapter has a title, a line of text and its own arrangement of photographs, from the haldi and the ceremony to the couple's portraits. Space for each image is reserved in advance, so the page doesn't jump while photographs load.",
            },
            {
                image: "/projects/gilpix-services.jpg",
                title: "Services",
                body: "Photographs, films and albums, each described in terms of how the wedding actually runs: ceremonies, portraits and the moments in between.",
            },
            {
                image: "/projects/gilpix-about.jpg",
                title: "Behind Gilpix",
                body: "The studio's story, philosophy and team, followed by what a couple can expect before, during and after the wedding.",
            },
            {
                image: "/projects/gilpix-instagram.jpg",
                title: "Instagram",
                body: "A grid of recent frames near the end of the home page links to the studio's Instagram profile.",
            },
            {
                image: "/projects/gilpix-enquiry.jpg",
                title: "Enquiry",
                body: "The enquiry form asks for what the studio needs to reply honestly: both partners' names, contact details, the wedding date and the location. Venue, guest count, budget and the services wanted can be added too. The API checks every field and limits repeated submissions.",
            },
        ],
    },
    {
        slug: "abjad-marketing-website",
        category: "fullstack",
        title: "Abjad Marketing Website",
        tag: "Marketing Website",
        description:
            "A standalone marketing website developed to establish the Abjad brand online, communicate its offerings, and provide visitors with a clear, responsive browsing experience.",
        overview:
            "The website of Abjad Engineering Works, a precision machining company in Ambarnath, near Mumbai. It is a single page that takes a buyer from what the workshop can make, through its machines and products, to a phone call or an enquiry. Page titles, descriptions and structured data are written for people searching for CNC and VMC machining in the area.",
        features: [
            "Brand Presentation",
            "Responsive UI",
            "Service Showcase",
            "Website Deployment",
        ],
        tech: [
            "React",
            "JavaScript",
            "CSS",
            "Vite",
            "Node.js",
            "Express",
            "Vercel",
            "Cloudflare",
            "Custom Domains",
            "DNS Configuration",
            "HTTPS / SSL",
            "Git",
            "GitHub",
        ],
        sections: [
            {
                image: "/projects/abjad-site-home.jpg",
                title: "Home",
                body: "The first screen says what the company does and where, next to a panel styled like a machine display that shows the workshop's capacity. Calling and requesting a quote are both one tap away.",
            },
            {
                image: "/projects/abjad-site-machines.jpg",
                title: "Machines",
                body: "The CNC lathes, vertical machining centre and conventional lathe, each with a photograph and the figures an engineer looks for: turning diameter, length, spindle speed and control system.",
            },
            {
                image: "/projects/abjad-site-products.jpg",
                title: "Products",
                body: "Shafts, flanges, bushes, gears, couplings and custom parts, each with a short description, followed by the areas the workshop serves.",
            },
            {
                image: "/projects/abjad-site-about.jpg",
                title: "About",
                body: "Who the company is and what it machines, beside a short list of its strengths. The place names and services are written into the text so that local searches can find them.",
            },
            {
                image: "/projects/abjad-site-why-us.jpg",
                title: "Why choose us",
                body: "Five reasons to work with the company, covering equipment, quality checks, precision, pricing and delivery, on a dark band that breaks up the page.",
            },
            {
                image: "/projects/abjad-site-contact.jpg",
                title: "Contact",
                body: "Address, phone numbers, email and GSTIN beside a short enquiry form that asks only for a name, a phone number and the requirement. A map below shows the way to the workshop.",
            },
        ],
    },
    {
        slug: "attendance-management-system",
        category: "fullstack",
        title: "Attendance Management System",
        tag: "Full Stack",
        description:
            "Modernized a legacy PHP attendance application into a Laravel-based web application with PostgreSQL, role-based authentication, and separate workflows for administrators, teachers, and students.",
        features: [
            "Laravel Migration",
            "Role-Based Authentication",
            "PostgreSQL Integration",
            "Legacy Code Modernization",
            "Multi-role Workflows",
        ],
        tech: [
            "Laravel",
            "PHP",
            "PostgreSQL",
            "JavaScript",
        ],
    },

    // Machine learning and research projects
    {
        slug: "trimodal-transformer-indoor-positioning",
        category: "ml",
        title: "TriModalTransformer Indoor Positioning System",
        tag: "Research",
        description:
            "A transformer-based indoor localization framework using WiFi CSI, RTT, and Angle of Arrival (AoA). Combines multimodal feature fusion, federated learning, and meta-learning to investigate accurate, privacy-preserving indoor positioning.",
        features: [
            "Transformer Fusion",
            "Federated Learning",
            "Meta Learning",
            "Indoor Localization",
            "Multimodal Learning",
        ],
        tech: [
            "Python",
            "PyTorch",
            "Transformers",
            "Deep Learning",
            "Federated Learning",
            "Meta-Learning",
            "WiFi CSI",
            "RTT",
            "AoA",
        ],
    },
    {
        slug: "wifi-csi-activity-recognition",
        category: "ml",
        title: "WiFi CSI Human Activity Recognition",
        tag: "Wireless AI",
        description:
            "An activity recognition system using WiFi Channel State Information collected with ESP32 hardware. Includes signal preprocessing, filtering, feature extraction, and classification of human activities.",
        features: [
            "CSI Signal Processing",
            "ESP32 Data Collection",
            "Feature Engineering",
            "Deep Learning",
            "Activity Classification",
        ],
        tech: [
            "Python",
            "ESP-IDF",
            "Signal Processing",
            "PyTorch",
        ],
    },
    {
        slug: "fall-detection-deep-learning",
        category: "ml",
        title: "Fall Detection using Deep Learning",
        tag: "Computer Vision",
        description:
            "A comparative deep learning project evaluating CNN architectures for image-based fall detection, including custom CNNs, ResNet18, EfficientNet-B0, and DenseNet121.",
        features: [
            "CNN Architectures",
            "Model Benchmarking",
            "Transfer Learning",
            "Image Processing",
            "Performance Evaluation",
        ],
        tech: [
            "PyTorch",
            "OpenCV",
            "Transfer Learning",
        ],
    },
];

/** Full-stack projects that have screenshots get their own page. */
export const hasProjectPage = (project: Project) =>
    project.category === "fullstack" && (project.sections?.length ?? 0) > 0;

export const getProject = (slug: string) =>
    PROJECTS.find((project) => project.slug === slug && hasProjectPage(project));

export const ACHIEVEMENTS = [
    {
        title: "AI & Deep Learning Projects",
        body: "Delivered production-grade deep learning models spanning vision, sensing, and classification.",
        icon: FaBrain,
        stat: "10+",
        statLabel: "Models trained",
    },
    {
        title: "Wireless Sensing Research",
        body: "Novel CSI-based sensing and transformer localization research with privacy-first design.",
        icon: FaWifi,
        stat: "3",
        statLabel: "Research tracks",
    },
    {
        title: "Full Stack Web Development",
        body: "Shipped modern Laravel applications with secure, role-based architectures.",
        icon: TbBinaryTree,
        stat: "5+",
        statLabel: "Apps shipped",
    },
    {
        title: "End-to-End ML Systems",
        body: "Built complete pipelines from raw data acquisition to deployed inference.",
        icon: TbCpu,
        stat: "4",
        statLabel: "Full pipelines",
    },
];

export const COURSEWORK = [
    "Machine Learning",
    "Artificial Intelligence",
    "Deep Learning",
    "Data Structures",
    "Database Systems",
    "Computer Networks",
    "IoT",
];

export const CONTACT = {
    email: "arshilkhan8828@gmail.com",
    linkedin: "https://www.linkedin.com/in/arshil-khan-99460221a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    github: "https://github.com/Arshilkhan",
};
