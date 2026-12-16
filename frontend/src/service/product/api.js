import axios from "../../utils/axios.custom"



const fetchAllProductsByAdminAPI = (page, size, searchText, categoryId, status) => {
    const URL_BACKEND = `/api/admin/products`;

    return axios.get(URL_BACKEND, {
        params: {
            page: page,
            size: size,
            name: searchText || undefined,
            category_id: categoryId || undefined,
            product_status: status || undefined,
        }
    });
}

const fetchAllProductsAPI = (page, size, status, categoryId, name, minPrice, maxPrice) => {
    const URL_BACKEND = `/api/client/products`;
    return axios.get(URL_BACKEND, {
        params: {
            page: page,
            size: size,
            status: status || undefined,
            category_id: categoryId || undefined,
            name: name || undefined,
            min_price: minPrice || undefined,
            max_price: maxPrice || undefined
        }
    });
}

const get8LatestProductAPI = () => {
    const URL_BACKEND = `/api/client/products/new`;
    return axios.get(URL_BACKEND);
}

const getHotProductsAPI = () => {
    const URL_BACKEND = `/api/client/products/hot`;
    return axios.get(URL_BACKEND);
}

const createProductAPI = (data) => {
    const URL_BACKEND = `/api/admin/products`;
    return axios.post(URL_BACKEND, data);
}

const deleteProductAPI = (id) => {
    const URL_BACKEND = `/api/admin/products/${id}`;
    return axios.delete(URL_BACKEND);
}

const updateProductAPI = (id, data) => {
    console.log(data);
    const URL_BACKEND = `/api/admin/products/${id}`;
    return axios.put(URL_BACKEND, data);
}

const fetchProductDetailAPI = (id) => {
    const URL_BACKEND = `/api/client/products/${id}`;
    return axios.get(URL_BACKEND);
}

const updateProductIsHotAPI = (id, isHot) => {
    return axios.patch(
        `/api/admin/products/${id}/hot`,
        null,
        {
            params: { is_hot: isHot }
        }
    );
}

export {
    fetchAllProductsAPI,
    deleteProductAPI,
    createProductAPI,
    updateProductAPI,
    fetchAllProductsByAdminAPI,
    fetchProductDetailAPI,
    get8LatestProductAPI,
    getHotProductsAPI,
    updateProductIsHotAPI
}