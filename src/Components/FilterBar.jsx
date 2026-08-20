import "./FilterBar.css";

function FilterBar({
  category,
  setCategory,
  gender,
  setGender,
  price,
  setPrice,
  size,
  setSize,
  discount,
  setDiscount,
  sort,
  setSort,
}) {
  return (
    <div className="filter-wrapper">

      <div className="filter-left">

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Category</option>
          <option value="Running">Running</option>
          <option value="Lifestyle">Lifestyle</option>
          <option value="Casual">Casual</option>
          <option value="Motorsport">Motorsport</option>
        </select>

        <select
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        >
          <option value="">Price</option>
          <option value="3000to6000">₹3000 - ₹6000</option>
          <option value="above6000">Above ₹6000</option>
        </select>

        <select
          value={size}
          onChange={(e) => setSize(e.target.value)}
        >
          <option value="">Size</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>

        <select
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
        >
          <option value="">Discount</option>
          <option value="10">10%+</option>
          <option value="20">20%+</option>
        </select>

        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <option value="">Gender</option>
          <option value="Men">Men</option>
          <option value="Women">Women</option>
          <option value="Kids">Kids</option>
        </select>

      </div>

      <div className="filter-right">

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Recommended</option>
          <option value="low">Price Low To High</option>
          <option value="high">Price High To Low</option>
          <option value="rating">Top Rating</option>
        </select>

      </div>

    </div>
  );
}

export default FilterBar;