"use client"
import { useState, useEffect } from "react"
import Button from "@/components/ui/Button"
import { useImport } from "@/context/crm-context/importContactsContext"
import { AlertCircle } from "lucide-react"
import { ColumnMapping, ColumnStatus } from "@/context/crm-context/types"
import { parseCSV } from "@/utils/csv/csvParser"
import { TableHeader } from "@/components/crm/csvUpload/MapColumns/TableHeader"
import { TableRow } from "@/components/crm/csvUpload/MapColumns/TableRow"
import { getCustomFields } from "@/lib/crm-services"
import { AVAILABLE_FIELDS } from "@/constants/data"

// Helper function to create initial mappings
function createInitialMappings(headers: string[], rows: string[][]): ColumnMapping[] {
  // Keep track of which fields are already mapped
  const mappedFields = new Set<string>();

  const normalizeString = (str: string) => {
    return str.toLowerCase()
      .replace(/[0-9]/g, '')    // Remove numbers
      .replace(/\s+/g, '')      // Remove spaces
      .replace(/[^a-z]/g, '');  // Remove special characters
  };

  const findMatchingField = (headerName: string) => {
    const normalizedHeader = normalizeString(headerName);
    
    return AVAILABLE_FIELDS.find(field => {
      // Skip if this field is already mapped
      if (mappedFields.has(field.id)) return false;

      const normalizedFieldId = normalizeString(field.id);
      const normalizedFieldLabel = normalizeString(field.label);

      // Check if header contains the field name or vice versa
      return normalizedHeader.includes(normalizedFieldId) || 
             normalizedFieldId.includes(normalizedHeader) ||
             normalizedHeader.includes(normalizedFieldLabel) ||
             normalizedFieldLabel.includes(normalizedHeader);
    });
  };

  return headers.map((header, index) => {
    // Get all values for this column without limiting to 3
    const sampleValues = rows
      .map((row) => row[index])
      .filter(Boolean)
      .join(", ");

    let mappedTo = null;
    let status: ColumnStatus = "unmapped";

    // Try to find a matching field
    const matchedField = findMatchingField(header);

    if (matchedField) {
      mappedTo = matchedField.id;
      status = "mapped";
      // Mark this field as mapped
      mappedFields.add(matchedField.id);
    }

    return {
      columnName: header,
      sampleData: sampleValues || "No data",
      mappedTo,
      status,
      allData: rows.map(row => row[index] || '') // Store all data for each column
    };
  });
}

export function MapColumnsStep() {
  const {
    file,
    setCurrentStep,
    columnMappings,
    setColumnMappings,
    setCustomFields,
    isLoading,
    setIsLoading,
    setCountContacts
  } = useImport()

  const [columns, setColumns] = useState<ColumnMapping[]>(columnMappings || [])

  const [error, setError] = useState<string | null>(null)

  // ✅ Fetch custom fields on mount
  useEffect(() => {
    const fetchCustomFields = async () => {
      try {
        const response = await getCustomFields({
          page: 1,
          items_per_page: 100,
          sort_order: "asc",
        }, setIsLoading)
        if (response?.data) {
          setCustomFields(response.data)
        }
      } catch (error) {
        console.error("Error fetching custom fields:", error)
      }
    }

    fetchCustomFields()
  }, [setCustomFields])

  // ✅ Parse CSV and set initial mappings
  useEffect(() => {
    if (columnMappings?.length > 0 || !file) {
      setColumns(columnMappings || [])
      setIsLoading(false)
      if (!file) setError("No file provided")
      return
    }

    const parseFile = async () => {
      setIsLoading(true)
      try {
        const text = await file.text()
        const { headers, rows } = parseCSV(text)
        if (headers.length === 0)
          throw new Error("The CSV file appears to be empty or invalid")
           // Set the total count of contacts
        setCountContacts(rows.length)
        const initialMappings = createInitialMappings(headers, rows)
        setColumns(initialMappings)
        setColumnMappings(initialMappings)
      } catch (err) {
        setError(
          `Error reading file: ${
            err instanceof Error ? err.message : String(err)
          }`
        )
      } finally {
        setIsLoading(false)
      }
    }

    parseFile()
  }, [file, setColumnMappings, columnMappings])
  const handleFieldMapping = (index: number, fieldId: string | null) => {
    setColumns((prev) => {
      const updated = [...prev];
      
      if (fieldId !== null) {
        // First, check if this field is already mapped to another column
        const existingMappingIndex = prev.findIndex(
          (col, i) => i !== index && col.mappedTo === fieldId
        );
  
        // If found, unmap the existing column
        if (existingMappingIndex !== -1) {
          updated[existingMappingIndex] = {
            ...updated[existingMappingIndex],
            mappedTo: null,
            status: "unmapped"
          };
        }
  
        // Update the current column
        updated[index] = {
          ...updated[index],
          mappedTo: fieldId,
          status: "mapped"
        };
      } else {
        // If fieldId is null, just unmap the current column
        updated[index] = {
          ...updated[index],
          mappedTo: null,
          status: "unmapped"
        };
      }
  
      setColumnMappings(updated);
      return updated;
    });
  };

  const handleSkipColumn = (index: number, skip: boolean) => {
    setColumns((prev) => {
      const updated = [...prev]
      updated[index] = {
        ...updated[index],
        status: skip
          ? "skipped"
          : updated[index].mappedTo
          ? "mapped"
          : "unmapped",
      }
      setColumnMappings(updated)
      return updated
    })
  }


  if (error)
    return <ErrorDisplay error={error} onBack={() => setCurrentStep("upload")} />

  return (
    <div>
      <div className="outline outline-1 outline-[#D3D6DA] rounded-lg">
      <div className="w-full overflow-x-auto">
  <div className="min-w-[768px]"> {/* Forces minimum width to prevent squishing */}
    <table className="w-full divide-y divide-[#D3D6DA]">
      <TableHeader />
      <tbody className="bg-white divide-y divide-[#D3D6DA]">
        {columns.map((column, index) => (
          <TableRow
            key={index}
            column={column}
            index={index}
            onFieldMapping={handleFieldMapping}
            onSkipColumn={handleSkipColumn}
          />
        ))}
      </tbody>
    </table>
  </div>
</div>
      </div>
    </div>
  )
}

function ErrorDisplay({
  error,
  onBack,
}: {
  error: string
  onBack: () => void
}) {
  return (
    <div className="p-6 text-center">
      <AlertCircle className="mx-auto h-12 w-12 text-red-500 mb-4" />
      <h3 className="text-lg font-medium">Error Loading CSV</h3>
      <p className="mt-2 text-gray-600">{error}</p>
      <Button onClick={onBack} className="mt-6">
        Go Back
      </Button>
    </div>
  )
}

function normalizeString(value: string): string {
  return value.toLowerCase().replace(/[\s-_]/g, "")
}
