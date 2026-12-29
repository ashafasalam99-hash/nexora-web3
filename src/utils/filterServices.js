export function filterServices(services, category) {
    if (category === "All") {
        return services;
    }

    return services.filter((service) => service.category === category);
}
