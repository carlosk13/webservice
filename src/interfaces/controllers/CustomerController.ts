import { CreateCustomerUsecase  } from "../../application/use-cases/customer/create-customer.usecase";
import { GetCustomerByIdUseCase } from "../../application/use-cases/customer/get-customer-by-id.usecase";
import { UpdateCustomerUseCase } from "../../application/use-cases/customer/update-customer.usescase";
import { DeleteCustomerUseCase } from "../../application/use-cases/customer/delete-customer.usecase";
import { GetCustomersUseCase } from "../../application/use-cases/customer/get-customers.usecase";

export class CustomerController {
    constructor(
        private readonly createCustomer: CreateCustomerUsecase,
        private readonly getAllCustomers: GetCustomersUseCase,
        private readonly getByIdCustomer: GetCustomerByIdUseCase,
        private readonly updateCustomer: UpdateCustomerUseCase,
        private readonly deleteCustomer: DeleteCustomerUseCase
    ) {}

    async getAll() {
        return this.getAllCustomers.execute();
    }

    async getById(id: string) {
        return this.getByIdCustomer.execute(id);
    }

    async create(data: any) {
        if (!data.name) throw new Error("Customer name is required");
        if (!data.email) throw new Error("Email is required");
        return this.createCustomer.execute(data);
    }

    async update(id: string, data: any) {
        return this.updateCustomer.execute(id, data);
    }

    async delete(id: string) {
        return this.deleteCustomer.execute(id);
    }
}