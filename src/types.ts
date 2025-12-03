// Ответ машины с backend’а (с ссылками)
export type CarResponse = {
    brand: string;
    model: string;
    color: string;
    registerNumber: string;      // было registrationNumber
    modelYear: number;
    price: number;
    _links: {
        self: {
            href: string;
        };
        car: {
            href: string;
        };
        owner: {
            href: string;
        };
    };
};

// Машина без ссылок — то, что вводит пользователь в форме
export type Car = {
    brand: string;
    model: string;
    color: string;
    registerNumber: string;      // было registrationNumber
    modelYear: number;
    price: number;
};

// Для обновления: нужно и тело, и URL
export type CarEntry = {
    car: Car;
    url: string;
};
