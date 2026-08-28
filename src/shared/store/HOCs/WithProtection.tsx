import { ComponentType, FC } from 'react';

export const WithProtection = <P extends object>(
	WrappedComponent: ComponentType<P>
) => {
	const ReturnedComponent: FC<P> = (props) => {
		// Защита временно отключена для проверки стенда без авторизации.
		// Раньше здесь был редирект на /signin при отсутствии accessToken.
		return <WrappedComponent {...props} />;
	};

	// У каждого компонента должно быть имя. Это поможет нам, когда будем использовать
	// dev tools'ы реакта
	ReturnedComponent.displayName = `withProtection${WrappedComponent.displayName}`;

	return ReturnedComponent;
};
