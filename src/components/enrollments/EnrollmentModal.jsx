import SettingModal from "../settings/SettingModal";

export default function EnrollmentModal({

    isOpen,

    onClose,

    title,

    children

}) {

    return (

        <SettingModal

            isOpen={isOpen}

            onClose={onClose}

            title={title}

        >

            {children}

        </SettingModal>

    );

}