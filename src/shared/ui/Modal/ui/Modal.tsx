import { ReactNode, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import s from './Modal.module.css';

type ModalProps = {
	children: ReactNode;
	onClose: () => void;
	title?: string;
};

export const Modal = ({ children, onClose, title }: ModalProps) => {
	const triggerRef = useRef<HTMLElement | null>(null);
	const closeRef = useRef<HTMLButtonElement | null>(null);
	const openCountRef = useRef(0);

	// запомним кто открыл, вернём фокус обратно при закрытии
	useEffect(() => {
		triggerRef.current = document.activeElement as HTMLElement | null;
		openCountRef.current += 1;
		closeRef.current?.focus();
	}, []);

	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				onClose();
			}
		};
		document.addEventListener('keydown', handleKeyDown);
		return () => {
			document.removeEventListener('keydown', handleKeyDown);
			// Возвращаем фокус на элемент, открывший модалку
			triggerRef.current?.focus();
		};
	}, [onClose]);

	return createPortal(
		<div className={s['modal-root']} role='dialog' aria-modal='true'>
			<button
				type='button'
				className={s['modal__backdrop']}
				aria-label='Закрыть окно'
				onClick={onClose}
			/>
			<div className={s['modal']}>
				<button
					ref={closeRef}
					type='button'
					className={s['modal__close']}
					aria-label='Закрыть'
					onClick={onClose}>
					&times;
				</button>
				{title && <h2 className={s['modal__title']}>{title}</h2>}
				<div className={classNames(s['modal__content'])}>{children}</div>
			</div>
		</div>,
		document.getElementById('modal-root') || document.body
	);
};
