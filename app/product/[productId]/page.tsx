import getProductById from "@/actions/getProductById";
import Container from "@/app/components/Container";
import NullData from "@/app/components/products/NullData";
import ProductDetails from "@/app/product/[productId]/ProductDetails";
import AddRating from "./AddRating";
import ListRating from "./ListRating";
import getCurrentUser from "@/actions/getCurrentUser";

interface IdParams {
  productId?: string;
}

const Product = async ({ params }: { params: IdParams }) => {
  const user = await getCurrentUser();
  const product = await getProductById(params);

  if (!product) {
    return (
      <div className="px-4 py-10">
        <Container>
          <NullData title="Ce produit est introuvable ou n'existe plus." />
        </Container>
      </div>
    );
  }

  return (
    <div className="px-2 py-6 sm:px-6 sm:py-10">
      <Container>
        <ProductDetails product={product} />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <AddRating product={product} user={user} />
          </div>
          <div className="lg:col-span-7">
            <ListRating product={product} />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Product;
