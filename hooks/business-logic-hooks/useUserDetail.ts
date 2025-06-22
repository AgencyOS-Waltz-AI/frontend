import { useState, useMemo, useCallback } from 'react'
import { Lead } from './useLeads'

export function useUserDetail(leads: Lead[], searchLeadsResult: Lead[]) {
  {
    const [selectedEmails, setSelectedEmails] = useState<string[]>([])
    const [hiddenColumns, setHiddenColumns] = useState<string[]>([])
    const [searchTerm, setSearchTerm] = useState<string>('')
    const [isPopoverOpen, setIsPopoverOpen] = useState(false)
    const [selectedKeywords, setSelectedKeywords] = useState<string[]>([])
    const [selectedUsers, setSelectedUsers] = useState<Lead[]>([])

    // const toggleSelect = useCallback(
    //   (user: User) => {
    //     setSelectedUsers(prev => {
    //       const exists = prev.some(selected => selected.id === user.id)
    //       const updatedUsers = exists
    //         ? prev.filter(u => u.id !== user.id)
    //         : [...prev, user]

    //       if (updatedUsers.length === 0 && selectedKeywords.length > 0) {
    //         setSelectedKeywords([])
    //       }

    //       return updatedUsers
    //     })
    //   },
    //   [selectedKeywords]
    // )

    const filteredUsers = useMemo(() => {
      return selectedKeywords.length > 0
        ? leads?.filter(user =>
            selectedKeywords?.some(keyword =>
              user?.userEmail?.toLowerCase().includes(keyword.toLowerCase())
            )
          )
        : leads
    }, [selectedKeywords, leads])

    const filteredSearchUsers = useMemo(() => {
      return selectedKeywords.length > 0
        ? searchLeadsResult?.filter(user =>
            selectedKeywords?.some(keyword =>
              user?.userEmail?.toLowerCase().includes(keyword.toLowerCase())
            )
          )
        : searchLeadsResult
    }, [selectedKeywords, searchLeadsResult])

    const filteredEmails = useMemo(() => {
      return leads
        .map(user => user?.userEmail)
        .filter(email =>
          email?.toLowerCase().includes(searchTerm.toLowerCase())
        )
    }, [searchTerm, leads])

    const handleEmailToggle = useCallback(
      (email: string) => {
        setSelectedEmails(prev => {
          const updatedEmails = prev.includes(email)
            ? prev.filter(e => e !== email)
            : [...prev, email]
          localStorage.setItem('selectedEmails', JSON.stringify(updatedEmails))
          const matchedUsers = leads.filter(user =>
            updatedEmails.includes(user.userEmail)
          )
          setSelectedUsers(matchedUsers)
          if (!prev.includes(email) && searchTerm.trim() !== '') {
            setSelectedKeywords(prevKeywords =>
              prevKeywords.includes(searchTerm)
                ? prevKeywords
                : [...prevKeywords, searchTerm]
            )
          }
          setSelectedKeywords(prevKeywords => {
            return prevKeywords.filter(keyword =>
              leads.some(
                user =>
                  user.userEmail.includes(keyword) &&
                  updatedEmails.includes(user.userEmail)
              )
            )
          })
          console.log("updatedEmails", updatedEmails)
          return updatedEmails
          
        })
      },
      [searchTerm, leads]
    )

    const handleKeywordSelect = useCallback(
      (keyword: string) => {
        const matchedEmails = leads
          .filter(user =>
            user?.userEmail.toLowerCase().includes(keyword.toLowerCase())
          )
          .map(user => user?.userEmail)

        const hasSelectedEmails = matchedEmails.some(email =>
          selectedEmails.includes(email)
        )

        if (hasSelectedEmails) {
          setSelectedKeywords(prev =>
            prev.includes(keyword) ? prev : [...prev, keyword]
          )
          setSearchTerm('')
          setIsPopoverOpen(false)
        }
      },
      [selectedEmails]
    )

    const removeKeyword = useCallback((keyword: string) => {
      setSelectedKeywords(prev => {
        const newKeywords = prev.filter(k => k !== keyword)
        const matchedUsers =
          newKeywords.length > 0
            ? leads.filter(user =>
                newKeywords.some(kw => user.userEmail.includes(kw))
              )
            : []
        setSelectedEmails(matchedUsers.map(user => user.userEmail))
        setSelectedUsers(matchedUsers)
        return newKeywords
      })
    }, [])

    const handleSelectAll = useCallback(() => {
      const isAllSelected = filteredEmails.every(email =>
        selectedEmails.includes(email)
      )

      if (isAllSelected) {
        const updatedEmails = selectedEmails.filter(
          email => !filteredEmails.includes(email)
        )
        setSelectedEmails(updatedEmails)
        localStorage.setItem('selectedEmails', JSON.stringify(updatedEmails))

        setSelectedUsers(prev =>
          prev.filter(user => !filteredEmails.includes(user.userEmail))
        )
        setSelectedKeywords(prev =>
          prev.filter(
            keyword => !filteredEmails.some(email => email.includes(keyword))
          )
        )
      } else {
        const updatedEmails = [
          ...new Set([...selectedEmails, ...filteredEmails])
        ]
        setSelectedEmails(updatedEmails)
        localStorage.setItem('selectedEmails', JSON.stringify(updatedEmails))

        const matchedUsers = leads.filter(user =>
          filteredEmails.includes(user.userEmail)
        )
        setSelectedUsers(prev => [...new Set([...prev, ...matchedUsers])])
        if (searchTerm.trim() !== '') {
          setSelectedKeywords(prev =>
            prev.includes(searchTerm)
              ? prev.map(keyword =>
                  filteredEmails.some(email => email.includes(keyword))
                    ? searchTerm
                    : keyword
                )
              : [...prev, searchTerm]
          )
        }
      }

      setSearchTerm('')
      setIsPopoverOpen(false)
    }, [filteredEmails, searchTerm, selectedEmails, leads])

    const toggleColumnVisibility = useCallback((columnKey: string) => {
      setHiddenColumns(prev =>
        prev.includes(columnKey)
          ? prev.filter(col => col !== columnKey)
          : [...prev, columnKey]
      )
    }, [])

    return {
      selectedEmails,
      selectedUsers,
      selectedKeywords,
      hiddenColumns,
      searchTerm,
      isPopoverOpen,
      filteredUsers,
      filteredEmails,
      setSearchTerm,
      setIsPopoverOpen,
      // toggleSelect,
      handleEmailToggle,
      filteredSearchUsers,
      handleKeywordSelect,
      removeKeyword,
      handleSelectAll,
      toggleColumnVisibility
    }
  }
}
