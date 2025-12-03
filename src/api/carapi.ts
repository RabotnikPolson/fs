import axios from 'axios';
import { CarResponse, Car, CarEntry } from '../types';

// Получить список машин
export const getCars = async (): Promise<CarResponse[]> => {
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/cars`);
    return response.data._embedded.cars;
};

// Удалить машину по ссылке
export const deleteCar = async (link: string): Promise<CarResponse> => {
    const response = await axios.delete(link);
    return response.data;
};

// Добавить машину
export const addCar = async (car: Car): Promise<CarResponse> => {
    const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/cars`,
        car,
        {
            headers: {
                'Content-Type': 'application/json',
            },
        },
    );

    return response.data;
};

// Обновить машину
export const updateCar = async (carEntry: CarEntry): Promise<CarResponse> => {
    const response = await axios.put(carEntry.url, carEntry.car, {
        headers: {
            'Content-Type': 'application/json',
        },
    });

    return response.data;
};
