            import axios from "axios";
            import { useEffect, useState } from "react"

            export function Load(){
                const[products,setProducts]= useState([{ id: '', title: '', category: '', image: '' }]);
                const[cartItem,setCartItem] = useState([]);
                const[searchTerm,setSearchTearm] =useState("");
                useEffect(()=>{
                    axios.get(`https://fakestoreapi.com/products`)
                    .then(res=>{
                        setProducts(res.data);
                        console.log(products);

                    })
                },[])

             


        const handleAddToCart =(product)=>{

            setCartItem(prevCart=>{
                const cartExists = prevCart.find(item=>item.id === product.id);
                if(cartExists){
                    return prevCart;
                }
                else{
                    return [...prevCart,product]    
                }
            })

           
        }

         const handleSearchChange  =(e)=>{
                    setSearchTearm(e.target.value);
            }   

        const filteredProducts= products.filter(pro=>{
         return    pro.title.toLowerCase().includes(searchTerm.toLowerCase());
        });
            

                return(
                    <div className="container-fluid">
                    
                    <header className="bg-dark w-100 p-2 text-white d-flex justify-content-between">
                            <div>flipcart</div>
                            <div> <input type="text" value={searchTerm} onChange={handleSearchChange}/>
                             <button>Search</button></div>
                            <div>
                                <span>Cart</span>
                                <button className="btn text-white">{cartItem.length}</button>
                            </div>
                    </header>

                <section>
                        <div className="d-flex flex-wrap">
                            {
                                filteredProducts.map((pro,index)=>(
                                    <div key={index} className="card">
                                    <div className="card-header">
                                        <img src={pro.image} width={330} className="w-100" height={200} alt="" />
                                    </div>

                                    <div className="card-body">
                                            <p>{pro.category}</p>
                                            <p>{pro.id}</p>
                                            <p>{pro.title}</p>
                                    </div>

                                    <div className="card-footer">
                                        <button onClick={()=>handleAddToCart(pro)} className="btn btn-warning">Add to Cart</button>
                                    </div>
                            </div>
                                ))
                            }
                        </div>
                        </section>
                    </div>

                )
            }