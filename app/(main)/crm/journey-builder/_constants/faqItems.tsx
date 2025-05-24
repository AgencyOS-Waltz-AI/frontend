import { title } from "process";

export interface FAQPoint {
  title: string;
  description: string;
  subdescription?: FAQSubDescription;
  points: FAQPoint[];
  titleStyle?: string;
  descriptionStyle?: string;
  isBulletPoint?: boolean;
}
export interface FAQSubDescription {
  title: string;
  description: string;
  titleStyle?: string;
  descriptionStyle?: string;
}


export interface FAQItem {
  title: string;
  description: string;
  subDescription?: FAQSubDescription[];
  points: FAQPoint[];
  steps?: string[];
  summary?: string;
  titleStyle?: string;
  descriptionStyle?: string;
  summaryStyle?: string;
}

export const faqItems: FAQItem[] = [
  {
    title: 'What is Email Journey',
    description: 'Email Journey is the process of sending automated emails based on pre-defined conditions. Think of it as setting up a series of "if this, then that" statements. For example:',
    points: [
      {
        title: 'If a new contact subscribes to your newsletter, then automatically send them a welcome email.',
        description: '',
        points: [],
        isBulletPoint: true
      },
      {
        title: 'If someone clicks a link in your promotional email, then add them to a "Highly Engaged" tag.',
        description: '',
        points: [],
        isBulletPoint: true
      },
      {
        title: 'If it\'s a contact\'s birthday, then send them a special birthday offer.',
        description: '',
        points: [],
        isBulletPoint: true
      }

    ],

    summary: 'Journey frees you from repetitive tasks, ensures timely communication, and allows you to deliver the right message to the right person at the right time.',
  },
  {
    title: 'Understanding the Building Blocks: Triggers, Actions, and Rules',
    description: `Every Journey is built from three core components: Triggers, Actions, and Rules. Let's break down each one:`,
    subDescription: [
      {
        title: "1. Triggers: What Starts the Journey?",
        description: `A trigger is the event that initiates an Journey. It's the "if" part of our "if this, then that" statement. Here are the triggers available:`,
        titleStyle: 'font-semibold',
      }
    ],
    points: [
      {
        title: "Contact Added to List:",
        description: "Starts the Journey when a new contact is added to a specific list. Example: Welcome new subscribers.",
        points: [],
        isBulletPoint: true,
        titleStyle: 'font-semibold'
      },
      {
        title: "User Submits a Form:",
        description: "Starts the Journey when a contact submits a specific form on your website. Example: Send a lead magnet after a form submission.",
        points: [],
        isBulletPoint: true,
        titleStyle: 'font-semibold'
      },
      {
        title: "Tag Added/Removed:",
        description: `Starts the Journey when a tag is added to or removed from a contact's profile"`,
        points: [
          {
            title: "",
            description: `Example: Trigger a follow-up sequence when a contact is tagged as "Interested in Product X`,
            points: [],
            isBulletPoint: false,
            descriptionStyle: 'italic'
          },
        ],
        isBulletPoint: true,
        titleStyle: 'font-semibold'
      },
      {
        title: "Email Opened:",
        description: "Starts the Journey when a contact opens a specific email. Example: Send a follow-up email after a week of inactivity.",
        points: [
          {
            title: "",
            description: "Example: Send a follow-up email a few days after the initial email is opened",
            points: [],
            isBulletPoint: false,
            descriptionStyle: 'italic text-sm'
          }
        ],
        isBulletPoint: true,
        titleStyle: 'font-semibold',
      },
      {
        title: "Email Not Opened:",
        description: "Starts the Journey when a contact doesn't open a specific email after a certain period.",
        points: [
          {
            title: "",
            description: "Example: Resend the email with a different subject line.",
            points: [],
            isBulletPoint: false,
            descriptionStyle: 'italic text-sm'
          }
        ],
        isBulletPoint: true,
        titleStyle: 'font-semibold',
      },
      {
        title: "Link Clicked in an Email:",
        description: "Starts the Journey when a contact clicks a specific link within an email.",
        points: [
          {
            title: "",
            description: "Example: Send more information about the product they clicked on.",
            points: [],
            isBulletPoint: false,
            descriptionStyle: 'italic text-sm'
          }
        ],
        isBulletPoint: true,
        titleStyle: 'font-semibold',
      },
      {
        title: "Email Replied:",
        description: "Starts the Journey when a contact replies to a specific email.",
        points: [
          {
            title: "",
            description: "Example: Notify a sales representative of a reply.",
            points: [],
            isBulletPoint: false,
            descriptionStyle: 'italic text-sm'
          }
        ],
        isBulletPoint: true,
        titleStyle: 'font-semibold',
      },
      {
        title: "Email Not Delivered:",
        description: "Starts the Journey when an email bounces or is otherwise undeliverable.",
        points: [
          {
            title: "",
            description: "Example: Remove the contact from your list to maintain a healthy sender reputation.",
            points: [],
            isBulletPoint: false,
            descriptionStyle: 'italic text-sm'
          }
        ],
        isBulletPoint: true,
        titleStyle: 'font-semibold',
      },
      {
        title: "Unsubscribed from Emails:",
        description: "Starts the Journey when a contact unsubscribes from your email list.",
        points: [
          {
            title: "",
            description: "Example: Confirm the unsubscription and potentially offer a different way to stay connected.",
            points: [],
            isBulletPoint: false,
            descriptionStyle: 'italic text-sm'
          }
        ],
        isBulletPoint: true,
        titleStyle: 'font-semibold',
      },
      {
        title: "Specific Date:",
        description: "Starts the Journey on a specific date (e.g., a contact's birthday, anniversary).",
        points: [
          {
            title: "",
            description: "Example: Send a birthday discount code.",
            points: [],
            isBulletPoint: false,
            descriptionStyle: 'italic text-sm'
          }
        ],
        isBulletPoint: true,
        titleStyle: 'font-semibold',
      },
      {
        title: "Delayed After Action:",
        description: "Starts the Journey a set amount of time after another action has been completed within the Journey.",
        points: [
          {
            title: "",
            description: "Example: Send a thank you email 3 days after a purchase.",
            points: [],
            isBulletPoint: false,
            descriptionStyle: 'italic text-sm'
          }
        ],
        isBulletPoint: true,
        titleStyle: 'font-semibold',
      },
      {
        title: "Recurring Schedule:",
        description: "Starts the Journey on a repeating schedule (e.g., every Monday, every month).",
        points: [
          {
            title: "",
            description: "Example: Send a monthly newsletter.",
            points: [],
            isBulletPoint: false,
            descriptionStyle: 'italic text-sm'
          }
        ],
        isBulletPoint: true,
        titleStyle: 'font-semibold',
      },

    ]
  },
  {
    title: 'Building Your First Journey (Step-by-Step)',
    description: "Let's create a simple Journey: A welcome email for new subscribers.",
    points: [],
    steps: [
      'Click "Create Journey".',
      'Name Your Journey: Give it a descriptive name (e.g., "New Subscriber Welcome").',
      'Choose a Trigger: Select "Contact Added to List".',
      'Specify the list to which this trigger applies (e.g., "Newsletter Subscribers").',
      'Add an Action: Click "Add Action".',
      'Select "Send an Email".',
      'Choose the welcome email template you\'ve created.',
      'Save and Activate: Save your Journey and toggle the "Active" switch to turn it on.'
    ],
    summary: 'That\'s it! Now, anyone added to the "Newsletter Subscribers" list will automatically receive your welcome email.'
  },
  {
    title: 'Best Practices for Journey Success',
    description: "",
    points: [
      {
        title: "Plan Your Journeys:",
        description: "Before you start building, map out the customer journey and identify opportunities for Journey.",
        points: [],
        titleStyle: 'font-semibold'
      },
      {
        title: "Personalize Your Emails:",
        description: "Use merge tags to address contacts by name and tailor content to their interests.",
        points: [],
        titleStyle: 'font-semibold'
      },
      {
        title: "Segment Your Audience:",
        description: "Use tags and lists to send targeted messages to specific groups of contacts. ",
        points: [],
        titleStyle: 'font-semibold'
      },
      {
        title: "Test Thoroughly:",
        description: "Always test your Journeys before activating them to ensure they work as expected. Send test emails to yourself!",
        points: [],
        titleStyle: 'font-semibold'
      },
      {
        title: "Monitor Performance:",
        description: "Track key metrics like open rates, click-through rates, and conversions to identify areas for improvement.",
        points: [],
        titleStyle: 'font-semibold'
      },
      {
        title: "Don't Over-Automate:",
        description: "Avoid sending too many emails too frequently. Respect your contacts' inbox.",
        points: [],
        titleStyle: 'font-semibold'
      },
    ],
  },
  {
    title: 'Troubleshooting & FAQs',
    description: "",
    points: [
      {
        title: "My Journey isn't working!",
        description: "",
        points: [
          {
            title: "",
            description: "Check the trigger: Is the trigger correctly configured? Is the contact meeting the trigger criteria?",
            points: [],
            isBulletPoint: true
          },
          {
            title: "",
            description: "Check the status: Is the Journey active?",
            points: [],
            isBulletPoint: true
          },

        ],
        titleStyle: 'font-semibold'
      },
      {
        title: "How do I edit an Journey?",
        description: "",
        points: [
          {
            title: "",
            description: "Click on the Journey name in the Journey list to open it for editing.",
            points: [],
            isBulletPoint: true
          }
        ],
        titleStyle: 'font-semibold'
      },
      {
        title: "Can I duplicate an Journey?",
        description: "",
        points: [
          {
            title: "",
            description: "Yes, you can duplicate an existing Journey to save time when creating similar workflows.",
            points: [],
            isBulletPoint: true
          }
        ],
        titleStyle: 'font-semibold'
      },
      {
        title: "",
        description: "",
        points: [
          {
            title: "What's the limit to the number of Journeys I can create?",
            description: "(Specify your plan limits here)",
            points: [],
            isBulletPoint: true
          }
        ],
        titleStyle: 'font-semibold'
      },

    ],
  }
];