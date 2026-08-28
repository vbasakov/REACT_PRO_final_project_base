import {
	BaseQueryFn,
	FetchArgs,
	FetchBaseQueryError,
	fetchBaseQuery,
} from '@reduxjs/toolkit/query';
import { RootState } from '../types';

// Заглушка для авторизации: login/register не ходят на бэкенд,
// а возвращают фейкового пользователя, чтобы можно было тестировать без сервера.
const MOCK_USER = {
	id: 'mock-user-id',
	email: 'mock@test.ru',
};
const MOCK_TOKEN = 'mock-access-token';

const rawBaseQuery: BaseQueryFn<
	FetchArgs | string,
	unknown,
	FetchBaseQueryError
> = fetchBaseQuery({
	baseUrl: process.env.API_URL,
	prepareHeaders: (headers, { getState }) => {
		const accessToken = (getState() as RootState).user.accessToken;

		if (accessToken) {
			headers.set('authorization', accessToken);
		}
		return headers;
	},
});

const getUrl = (arg: FetchArgs | string): string => {
	if (typeof arg === 'string') return arg;
	return arg.url;
};

const isAuthRequest = (arg: FetchArgs | string): boolean => {
	const url = getUrl(arg);
	return url.includes('/auth/login') || url.includes('/auth/register');
};

const isLikeRequest = (arg: FetchArgs | string): boolean => {
	if (typeof arg === 'string') return false;
	const url = arg.url;
	const method = (arg.method ?? 'GET').toUpperCase();
	return url.includes('/likes') && (method === 'PUT' || method === 'DELETE');
};

const getProductIdFromUrl = (url: string): string => {
	const match = url.match(/\/products\/([^/]+)\/likes/);
	return match?.[1] ?? '';
};

export const customBaseQuery: BaseQueryFn<
	FetchArgs | string,
	unknown,
	FetchBaseQueryError
> = async (arg, api, extraOptions) => {
	if (isAuthRequest(arg)) {
		return { data: { user: MOCK_USER, accessToken: MOCK_TOKEN } };
	}

	if (isLikeRequest(arg)) {
		const productId = getProductIdFromUrl(getUrl(arg));
		return {
			data: {
				like: { id: 'mock-like-id', userId: MOCK_USER.id, productId },
			},
		};
	}

	return rawBaseQuery(arg, api, extraOptions);
};
