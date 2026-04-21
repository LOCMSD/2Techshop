/* eslint-disable react/prop-types */
const title = "All Categories";
import Data from "/src/products.json";

const ShopCategory = ({ filterItem, menuItems, setProducts, selectedCategory }) => {
  return (
    <>
      <div className="widget-header">
        <h3 className="ms-2">{title}</h3>
      </div>
      <div className="d-flex flex-wrap">
        <button className={`m-2 ${selectedCategory === 'All' ? 'bg-warning' : ''}`} onClick={() => setProducts(Data)} style={{borderRadius:'6px'}}>
          All
        </button>

        {menuItems.map((val, id) => {
          console.log(val);
          
          return (
            // <button className={`m-2 ${selectedCategory === val ? 'bg-warning' : ''}`} onClick={() => filterItem(val)} key={id}>
            //   {val}
            // </button>

            <button
              style={{width:'100px', height:'50px', padding:'0', borderRadius:'6px'}}
              className={`m-2 widget ${selectedCategory === val ? 'bg-warning' : ''}`} onClick={() => filterItem(val)} key={id}
            >
              {val}
            </button>
          );
        })}
      </div>
    </>
  );
};

export default ShopCategory;
