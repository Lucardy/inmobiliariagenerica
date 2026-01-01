import React from 'react';
import Modal from '../Modal/Modal';
import Button from '../Button/Button';
import './ConfirmModal.css';

const ConfirmModal = ({
    isOpen,
    title = 'Confirmar acción',
    message,
    confirmLabel = 'Confirmar',
    cancelLabel = 'Cancelar',
    onConfirm,
    onCancel,
    confirmVariant = 'danger', // 'danger' | 'primary' | 'secondary'
    isLoading = false
}) => {
    const handleConfirm = () => {
        if (!isLoading && onConfirm) {
            onConfirm();
        }
    };

    const handleCancel = () => {
        if (!isLoading && onCancel) {
            onCancel();
        }
    };

    const confirmColor = confirmVariant === 'danger' ? 'danger' : 'primary';

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleCancel}
            size="sm"
            className="confirm-modal"
            title={title}
        >
            <div className="confirm-modal-body">
                <div className="confirm-modal-icon">!</div>
                {message && <p className="confirm-modal-message">{message}</p>}
                <div className="confirm-modal-actions">
                    <Button
                        type="button"
                        color="secondary"
                        size="md"
                        onClick={handleCancel}
                        disabled={isLoading}
                    >
                        {cancelLabel}
                    </Button>
                    <Button
                        type="button"
                        color={confirmColor}
                        size="md"
                        onClick={handleConfirm}
                        loading={isLoading}
                        disabled={isLoading}
                    >
                        {confirmLabel}
                    </Button>
                </div>
            </div>
        </Modal>
    );
};

export default ConfirmModal;

