import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
import {
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBCard,
  MDBCardBody,
  MDBCardImage,
  MDBBtn,
  MDBRipple
} from "mdb-react-ui-kit";
import "./collection.css";

const Collection = () => {
  const [productData, setProductData] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const ApiCall = async () => {
    const res = await axios.get("https://fakestoreapi.com/products");
    setAllProducts(res.data);
    setProductData(res.data);
  };

  useEffect(() => {
    ApiCall();
  }, []);

  const viewProduct = (product) => {
    navigate(`/viewproduct/${product.id}`, { state: { product } });

  };
  const filtered = useMemo(() => {
     return allProducts.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, allProducts])

  const SearchFunc = () => {
    setProductData(filtered);
  };

  const backToProduct = () => {
    setProductData(allProducts);
    setSearch("");
  };

  return (
    <>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px", marginTop: "15px" }}>
        <input
          type="search"
          className="form-control rounded"
          style={{ width: "220px" }}
          aria-label="Search"
          placeholder="Search Products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={SearchFunc}>Search</button>
        <button onClick={backToProduct}>All Product</button>
      </div>

      <MDBContainer fluid className="my-5 text-center">
        <h4 className="mt-4 mb-5">
          <strong>Collection</strong>
        </h4>

        <MDBRow>
          {productData.map((item) => (
            <MDBCol md="12" lg="4" className="mb-4" key={item.id}>
              <MDBCard>
                <MDBRipple rippleColor="light" rippleTag="div" className="bg-image rounded hover-zoom">
                  <MDBCardImage
                    src={item.image}
                    fluid
                    className="w-100"
                    style={{
                      height: "350px",
                      objectFit: "contain",
                      borderRadius: "10px"
                    }}
                  />
                </MDBRipple>

                <MDBCardBody>
                  <h5 className="card-title mb-3">{item.title}</h5>
                  <p>{item.category}</p>
                  <h6 className="mb-3">${item.price}</h6>

                  <MDBBtn onClick={() => viewProduct(item)}>View Product</MDBBtn>
                </MDBCardBody>
              </MDBCard>
            </MDBCol>
          ))}
        </MDBRow>
      </MDBContainer>
    </>
  );
};

export default Collection;
