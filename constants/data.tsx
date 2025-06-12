
import { Clipboard, ClipboardList, GitFork, Mail, MessageCircleMore, PhoneIcon, User, UserCog } from "lucide-react"


// Available fields to map to
export const AVAILABLE_FIELDS = [
  { id: "form", label: "Form", icon: <ClipboardList className="w-4 h-4 text-gray-500"/>  },
  { id: "source", label: "Source", icon: <GitFork className="w-4 h-4 text-gray-500"/>  },
  { id: "type", label: "Type", icon: <UserCog className="w-4 h-4 text-gray-500"/> },
  { id: "email", label: "Email", icon:   <Mail className="w-4 h-4 text-gray-500"/>  },
  { id: "firstName", label: "First Name", icon: <User className="w-4 h-4 text-gray-500"/> },
  { id: "lastName", label: "Last Name", icon: <User className="w-4 h-4 text-gray-500"/>  },
  { id: "message", label: "Message", icon: <MessageCircleMore className="w-4 h-4 text-gray-500"/> },
  { id: "phone", label: "Phone Number", icon: <PhoneIcon className="w-4 h-4 text-gray-500"/> },
]

// Table heads 
export const tableHeaders = [
  { label: "" },  //for status column, empty label
  { label: "Your Column"},
  { label: "Sample" },
  { label: ""}, // for arrow column, empty label
  { label: "Field to Save Value to" },
  { label: "Skip Column" },
]

