import { FormInput, Mail, Home,Type, MessageSquare, Phone, Tag, User } from "lucide-react"

// Available fields to map to
export const AVAILABLE_FIELDS = [
  // { id: "name", label: "Name", icon: <User className="h-4 w-4 mr-2" /> },
  { id: "email", label: "Email", icon: <Mail className="h-4 w-4 mr-2" /> },
  { id: "firstName", label: "First Name", icon: <User className="h-4 w-4 mr-2" /> },
  { id: "lastName", label: "Last Name", icon: <User className="h-4 w-4 mr-2" /> },
  { id: "phone", label: "Phone Number", icon: <Phone className="h-4 w-4 mr-2" /> },
  { id: "message", label: "Message", icon: <MessageSquare className="h-4 w-4 mr-2" /> },
  { id: "source", label: "Source", icon: <FormInput className="h-4 w-4 mr-2" /> },
  { id: "type", label: "Type", icon: <FormInput className="h-4 w-4 mr-2" /> },
  { id: "tags", label: "Tags", icon: <Tag className="h-4 w-4 mr-2" /> },
  { id: "form", label: "Form", icon: <Tag className="h-4 w-4 mr-2" /> },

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

