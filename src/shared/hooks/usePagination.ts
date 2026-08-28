import { useCallback, useMemo, useState } from 'react';

export const usePagination = <T>(data: T[], itemsPerPage: number) => {
	const [currentPage, setCurrentPage] = useState<number>(1);
	const countPages = useMemo(
		() => Math.ceil(data.length / itemsPerPage),
		[data.length, itemsPerPage]
	);
	const MIN_PAGE = 1;

	const getCurrentData = useMemo(
		() =>
			data.slice(
				(currentPage - 1) * itemsPerPage,
				(currentPage - 1) * itemsPerPage + itemsPerPage
			),
		[data, currentPage, itemsPerPage]
	);

	const nextPage = useCallback(() => {
		setCurrentPage((currentPage) => Math.min(currentPage + 1, countPages));
	}, [countPages]);

	const prevPage = useCallback(() => {
		setCurrentPage((currentPage) => Math.max(currentPage - 1, MIN_PAGE));
	}, []);

	const setPagePaginated = useCallback(
		(page: number) => {
			const pageNumber = Math.max(MIN_PAGE, page);
			setCurrentPage(() => Math.min(pageNumber, countPages));
		},
		[countPages]
	);

	return {
		getCurrentData,
		countPages,
		currentPage,
		nextPage,
		prevPage,
		setPagePaginated,
	};
};
