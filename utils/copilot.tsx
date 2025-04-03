import { AssistantMessageProps, HeaderProps, Markdown, useChatContext, UserMessageProps } from "@copilotkit/react-ui";

export const CoPilotMessageIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path fillRule="evenodd" clipRule="evenodd" d="M5.41154 11.6226C5.43153 7.54823 8.74481 4.25 12.831 4.25C13.3517 4.25 13.8591 4.30346 14.3483 4.40493C14.7539 4.48906 15.1509 4.22847 15.235 3.82289C15.3192 3.41731 15.0586 3.02032 14.653 2.93619C14.0642 2.81406 13.4547 2.75 12.831 2.75C7.90571 2.75 3.91145 6.73812 3.91145 11.6596V11.6976L4.24831 15.0161C4.24607 15.0375 4.24184 15.0699 4.23393 15.1116C4.21427 15.2154 4.1722 15.3752 4.08259 15.5658C3.9077 15.9378 3.53497 16.4639 2.71331 16.9253C2.52116 17.0332 2.3186 17.2207 2.22914 17.5098C2.13982 17.7984 2.2003 18.0686 2.29778 18.2693C2.47544 18.6352 2.83635 18.9126 3.21382 19.1242C4.00745 19.5691 5.35516 19.9859 7.38562 20.2415L8.80743 20.5043L9.43595 20.724C15.4532 22.8275 21.7505 18.3671 21.7505 11.9965V11.6596C21.7505 10.8444 21.6407 10.0536 21.4346 9.30175C21.3251 8.90227 20.9125 8.66718 20.513 8.77668C20.1135 8.88617 19.8785 9.29877 19.988 9.69825C20.159 10.3221 20.2505 10.9796 20.2505 11.6596V11.9965C20.2505 17.3315 14.9755 21.0715 9.93094 19.308L9.19352 19.0502L7.6153 18.7585L7.59355 18.7558C5.72907 18.5227 4.61039 18.1623 4.03004 17.8604C4.76466 17.3245 5.19433 16.7266 5.44004 16.204C5.59018 15.8847 5.66771 15.602 5.70772 15.3908C5.72773 15.2852 5.73843 15.1971 5.74413 15.1306C5.74698 15.0974 5.74858 15.0694 5.74947 15.0473C5.74992 15.0363 5.75019 15.0267 5.75034 15.0186L5.7505 15.0076L5.75052 15.003L5.75053 15.0009C5.75053 15.0009 6.45772 14.9989 5.70772 15L5.75053 14.9989L5.75048 14.9615L5.41154 11.6226Z" fill="white" fillOpacity="0.8" />
        <path d="M19.7506 3C19.7506 2.58579 19.4148 2.25 19.0006 2.25C18.5864 2.25 18.2506 2.58579 18.2506 3V4.25H17.0006C16.5864 4.25 16.2506 4.58579 16.2506 5C16.2506 5.41421 16.5864 5.75 17.0006 5.75H18.2506V7C18.2506 7.41421 18.5864 7.75 19.0006 7.75C19.4148 7.75 19.7506 7.41421 19.7506 7V5.75H21.0006C21.4148 5.75 21.7506 5.41421 21.7506 5C21.7506 4.58579 21.4148 4.25 21.0006 4.25H19.7506V3Z" fill="white" fillOpacity="0.8" />
        <path d="M9.00058 13.5C9.55287 13.5 10.0006 13.0523 10.0006 12.5C10.0006 11.9477 9.55287 11.5 9.00058 11.5C8.4483 11.5 8.00058 11.9477 8.00058 12.5C8.00058 13.0523 8.4483 13.5 9.00058 13.5Z" fill="white" fillOpacity="0.8" />
        <path d="M13.0006 13.5C13.5529 13.5 14.0006 13.0523 14.0006 12.5C14.0006 11.9477 13.5529 11.5 13.0006 11.5C12.4483 11.5 12.0006 11.9477 12.0006 12.5C12.0006 13.0523 12.4483 13.5 13.0006 13.5Z" fill="white" fillOpacity="0.8" />
        <path d="M18.0006 12.5C18.0006 13.0523 17.5529 13.5 17.0006 13.5C16.4483 13.5 16.0006 13.0523 16.0006 12.5C16.0006 11.9477 16.4483 11.5 17.0006 11.5C17.5529 11.5 18.0006 11.9477 18.0006 12.5Z" fill="white" fillOpacity="0.8" />
    </svg>
);

export const CoPilotHistoryIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M14.8585 3.97679C15.2173 3.76969 15.3402 3.31099 15.1331 2.95227C14.926 2.59355 14.4673 2.47065 14.1085 2.67775L11.6591 4.09197C11.3003 4.29907 11.1774 4.75777 11.3845 5.11649L12.7988 7.56598C13.0059 7.9247 13.4646 8.0476 13.8233 7.8405C14.182 7.63339 14.3049 7.1747 14.0978 6.81598L13.5836 5.92537C14.4515 6.11965 15.2808 6.47299 16.0279 6.97216C17.2201 7.7688 18.1494 8.90109 18.6981 10.2259C19.2469 11.5506 19.3904 13.0084 19.1107 14.4147C18.8309 15.8211 18.1405 17.1129 17.1265 18.1268C16.1126 19.1408 14.8208 19.8313 13.4144 20.111C12.008 20.3907 10.5503 20.2472 9.22554 19.6984C7.90077 19.1497 6.76848 18.2204 5.97184 17.0282C5.1752 15.8359 4.75 14.4342 4.75 13.0003C4.75 12.5861 4.41421 12.2503 4 12.2503C3.58579 12.2503 3.25 12.5861 3.25 13.0003C3.25 14.7309 3.76317 16.4226 4.72463 17.8615C5.68609 19.3005 7.05266 20.422 8.65151 21.0843C10.2504 21.7465 12.0097 21.9198 13.707 21.5822C15.4044 21.2446 16.9635 20.4112 18.1872 19.1875C19.4109 17.9638 20.2442 16.4047 20.5819 14.7074C20.9195 13.01 20.7462 11.2507 20.0839 9.65183C19.4217 8.05298 18.3002 6.68641 16.8612 5.72495C15.9818 5.1373 15.0078 4.71711 13.9883 4.47921L14.8585 3.97679Z" fill="white" fill-opacity="0.8" />
        <path d="M11 9.25031C11.4142 9.25031 11.75 9.5861 11.75 10.0003V14.2503H15C15.4142 14.2503 15.75 14.5861 15.75 15.0003C15.75 15.4145 15.4142 15.7503 15 15.7503H11C10.5858 15.7503 10.25 15.4145 10.25 15.0003V10.0003C10.25 9.5861 10.5858 9.25031 11 9.25031Z" fill="white" fill-opacity="0.8" />
    </svg>
);


export const CoPilotUserIcon = () => (
    <div className="bg-[#EAF0FF] rounded-full w-10 h-10 flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" fill="#363538" />
            <path d="M12 22C16.4183 22 20 19.9853 20 17.5C20 15.0147 16.4183 13 12 13C7.58172 13 4 15.0147 4 17.5C4 19.9853 7.58172 22 12 22Z" fill="#363538" />
        </svg>
    </div>
);

export const CoPilotAssistIcon = () => (
    <div className="bg-blue-600 rounded-full w-10 h-10 flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="">
            <path d="M7.97878 2.68146C7.64256 1.77285 6.35744 1.77285 6.02122 2.68146L5.55581 3.93921C5.45011 4.22488 5.22488 4.45011 4.93921 4.55581L3.68146 5.02122C2.77285 5.35744 2.77285 6.64256 3.68146 6.97878L4.93921 7.44419C5.22488 7.54989 5.45011 7.77512 5.55581 8.06079L6.02122 9.31854C6.35744 10.2272 7.64256 10.2272 7.97878 9.31854L8.44419 8.06079C8.54989 7.77512 8.77512 7.54989 9.06079 7.44419L10.3185 6.97878C11.2272 6.64256 11.2272 5.35744 10.3185 5.02122L9.06079 4.55581C8.77512 4.45011 8.54989 4.22488 8.44419 3.93921L7.97878 2.68146Z" fill="white" />
            <path d="M16.3352 8.27773C15.7048 6.57409 13.2952 6.57409 12.6648 8.27773L11.7921 10.636C11.5939 11.1716 11.1716 11.5939 10.636 11.7921L8.27773 12.6648C6.57409 13.2952 6.57409 15.7048 8.27773 16.3352L10.636 17.2079C11.1716 17.4061 11.5939 17.8284 11.7921 18.364L12.6648 20.7223C13.2952 22.4259 15.7048 22.4259 16.3352 20.7223L17.2079 18.364C17.4061 17.8284 17.8284 17.4061 18.364 17.2079L20.7223 16.3352C22.4259 15.7048 22.4259 13.2952 20.7223 12.6648L18.364 11.7921C17.8284 11.5939 17.4061 11.1716 17.2079 10.636L16.3352 8.27773Z" fill="white" />
        </svg>
    </div>
)


export const Header = ({ }: HeaderProps) => {
    const { setOpen, icons, labels } = useChatContext()
    return (
        <div className='flex items-center justify-between bg-[#2E6CFF] px-4 py-3 text-white'>
            <h1 className='text-lg font-medium'>{labels.title}</h1>
            <div className='flex items-center gap-3'>
                <button className='hover:opacity-80'>
                    <CoPilotMessageIcon />

                </button>
                <button className='hover:opacity-80'>
                    <CoPilotHistoryIcon />

                </button>
                <div className='w-px border border-white/20 h-5'></div>
                <button className='hover:opacity-80' onClick={() => setOpen(false)}>
                    {icons.headerCloseIcon}
                </button>
            </div>
        </div>
    )
}

export const CustomAssistantMessage = (props: AssistantMessageProps) => {
    const { icons } = useChatContext()
    const { message, isLoading, subComponent } = props

    const avatarStyles =
        'bg-[#4361EE] min-h-8 min-w-8 rounded-full text-white flex items-center justify-center'
    const messageStyles = 'bg-gray-100 py-3 px-4 rounded-lg max-w-[80%]'

    const avatar = (
        <div className={avatarStyles}>
            <CoPilotAssistIcon />
        </div>
    )

    return (
        <div className='py-2'>
            <div className='flex items-center gap-3'>
                {!subComponent && avatar}
                <div className={messageStyles}>
                    {message && <Markdown content={message || ''} />}
                    {isLoading && icons.spinnerIcon}
                </div>
            </div>
            <div className='my-2'>{subComponent}</div>
        </div>
    )
}

export const CustomUserMessage = (props: UserMessageProps) => {
    const wrapperStyles = 'flex items-center gap-3 justify-end mb-4'
    const messageStyles =
        'bg-[#2E6CFF] text-white py-3 px-4 rounded-lg break-words flex-shrink-0 max-w-[80%]'
    const avatarStyles =
        'bg-[#EAF0FF] min-h-8 min-w-8 rounded-full text-white flex items-center justify-center'
    return (
        <div className={wrapperStyles}>
            <div className={messageStyles}>{props.message}</div>
            <div className={avatarStyles}>
                <CoPilotUserIcon />
            </div>
        </div>
    )
}



