import { CreateProductUseCase } from "../../application/use-cases/product/create-product.usecase";
import { GetAllProductsUseCase } from "../../application/use-cases/product/get-all-products.usecase";
import { GetProductByCodeUseCase } from "../../application/use-cases/product/get-product-by-code.usecase";
import { UpdateProductUseCase } from "../../application/use-cases/product/update-product.usecase";
import { DeleteProductUseCase } from "../../application/use-cases/product/delete-product.usecase";


export class ProductController {
    constructor(
        private readonly createProduct: CreateProductUseCase,
        private readonly getAllProducts: GetAllProductsUseCase,
        private readonly getByCodeProduct: GetProductByCodeUseCase,
        private readonly updateProduct: UpdateProductUseCase,
        private readonly deleteProduct: DeleteProductUseCase
    ) {}

    async getAll() {
        return this.getAllProducts.execute();
    }

    async getByCode(code: string) {
        return this.getByCodeProduct.execute(code);
    }

    async create(data: any) {
        if (!data.description) throw new Error("Description is required");
        if (data.price == null || data.price < 0) throw new Error("Invalid price");
        if (data.stock == null || data.stock < 0) throw new Error("Invalid stock");
        return this.createProduct.execute(data);
    }

    async update(code: string, data: any) {
        return this.updateProduct.execute(code, data);
    }

    async delete(code: string) {
        return this.deleteProduct.execute(code);
    }
}