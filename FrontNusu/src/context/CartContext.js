



// import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';

// const CartContext = createContext();

// const cartReducer = (state, action) => {
//   switch (action.type) {
//     case 'ADD_TO_CART':
//       const existingItem = state.find(item =>
//         item.id === action.payload.id ||
//         (item.productId === action.payload.productId && item.variantId === action.payload.variantId)
//       );

//       if (existingItem) {
//         return state.map(item =>
//           (item.id === action.payload.id ||
//             (item.productId === action.payload.productId && item.variantId === action.payload.variantId))
//             ? { ...item, quantity: item.quantity + (action.payload.quantity || 1) }
//             : item
//         );
//       } else {
//         return [...state, {
//           ...action.payload,
//           quantity: action.payload.quantity || 1
//         }];
//       }

//     case 'UPDATE_QUANTITY':
//       return state.map(item =>
//         item.id === action.payload.id
//           ? { ...item, quantity: action.payload.newQuantity }
//           : item
//       ).filter(item => item.quantity > 0);

//     case 'REMOVE_FROM_CART':
//       return state.filter(item => item.id !== action.payload.id);

//     case 'SET_CART':
//       return action.payload;

//     default:
//       return state;
//   }
// };


// export const CartProvider = ({ children }) => {
//   const [cart, dispatch] = useReducer(cartReducer, []);
//   const [cartCount, setCartCount] = useState(0);
//   const [wishlist, setWishlist] = useState(() => {
//     const savedWishlist = localStorage.getItem('wishlist');
//     return savedWishlist ? JSON.parse(savedWishlist) : [];
//   });
//   const [wishlistCount, setWishlistCount] = useState(0);

//   // Initialize cart and wishlist from localStorage
//   useEffect(() => {
//     const savedCart = localStorage.getItem('cart');
//     const savedWishlist = localStorage.getItem('wishlist');

//     if (savedCart) {
//       const parsedCart = JSON.parse(savedCart);
//       dispatch({ type: 'SET_CART', payload: parsedCart });
//       setCartCount(parsedCart.reduce((total, item) => total + item.quantity, 0));
//     }

//     if (savedWishlist) {
//       const parsedWishlist = JSON.parse(savedWishlist);
//       setWishlist(parsedWishlist);
//       setWishlistCount(parsedWishlist.length);
//     }
//   }, []);

//   // Update cartCount and persist cart
//   useEffect(() => {
//     const count = cart.reduce((total, item) => total + item.quantity, 0);
//     setCartCount(count);
//     localStorage.setItem('cart', JSON.stringify(cart));
//   }, [cart]);

//   // Update wishlistCount and persist wishlist
//   useEffect(() => {
//     setWishlistCount(wishlist.length);
//     localStorage.setItem('wishlist', JSON.stringify(wishlist));
//   }, [wishlist]);

//   const addToCart = (product, variant = null, quantity = 1) => {
//     const cartItem = variant
//       ? {
//         id: `${product._id || product.id}-${variant._id || variant.id}`,
//         productId: product._id || product.id,
//         variantId: variant._id || variant.id,
//         name: product.productName || product.name,
//         price: variant.discountPrice > 0 ? variant.discountPrice : variant.originalPrice,
//         originalPrice: variant.originalPrice,
//         image: product.image,
//         quantity,
//         brand: product.brandName || product.brand,
//         rating: product.rating || 0,
//         reviews: product.reviews, 
//         size: variant.size || product.size,
//         flavor: variant.flavor || product.flavor,
//         memberprice:variant.memberPrice

//       }
//       : product;

//     dispatch({
//       type: 'ADD_TO_CART',
//       payload: cartItem
//     });
//   };

//   const updateQuantity = (id, newQuantity) => {
//     dispatch({
//       type: 'UPDATE_QUANTITY',
//       payload: { id, newQuantity }
//     });
//   };

//   const removeFromCart = (id) => {
//     dispatch({ type: 'REMOVE_FROM_CART', payload: { id } });
//   };

//   const addToWishlist = (product) => {
//     setWishlist(prevWishlist => {
//       const isAlreadyInWishlist = prevWishlist.some(item => 
//         item.id === product.id || item._id === product._id
//       );

//       if (!isAlreadyInWishlist) {
//         return [...prevWishlist, product];
//       }
//       return prevWishlist;
//     });
//   };

//   const removeFromWishlist = (productId) => {
//     setWishlist(prevWishlist =>
//       prevWishlist.filter(item => item.id !== productId && item._id !== productId)
//     );
//   };

//   const isInWishlist = (productId) => {
//     return wishlist.some(item => item.id === productId || item._id === productId);
//   };

//   return (
//     <CartContext.Provider
//       value={{
//         cart,
//         wishlist,
//         cartCount,
//         wishlistCount,
//         addToCart,
//         addToWishlist,
//         removeFromWishlist,
//         updateQuantity,
//         removeFromCart,
//         isInWishlist
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => useContext(CartContext);









import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.find(item =>
        item.id === action.payload.id ||
        (item.productId === action.payload.productId && item.variantId === action.payload.variantId)
      );

      if (existingItem) {
        return state.map(item =>
          (item.id === action.payload.id ||
            (item.productId === action.payload.productId && item.variantId === action.payload.variantId))
            ? { ...item, quantity: item.quantity + (action.payload.quantity || 1) }
            : item
        );
      } else {
        return [...state, {
          ...action.payload,
          quantity: action.payload.quantity || 1
        }];
      }

    case 'UPDATE_QUANTITY':
      return state.map(item =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.newQuantity }
          : item
      ).filter(item => item.quantity > 0);

    case 'REMOVE_FROM_CART':
      return state.filter(item => item.id !== action.payload.id);

    case 'SET_CART':
      return action.payload;

    default:
      return state;
  }
};


export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const [cartCount, setCartCount] = useState(0);
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });
  const [wishlistCount, setWishlistCount] = useState(0);

  // Initialize cart and wishlist from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    const savedWishlist = localStorage.getItem('wishlist');

    if (savedCart) {
      const parsedCart = JSON.parse(savedCart);
      dispatch({ type: 'SET_CART', payload: parsedCart });
      setCartCount(parsedCart.reduce((total, item) => total + item.quantity, 0));
    }

    if (savedWishlist) {
      const parsedWishlist = JSON.parse(savedWishlist);
      setWishlist(parsedWishlist);
      setWishlistCount(parsedWishlist.length);
    }
  }, []);

  // Update cartCount and persist cart
  useEffect(() => {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    setCartCount(count);
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Update wishlistCount and persist wishlist
  useEffect(() => {
    setWishlistCount(wishlist.length);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Add this function to check membership status
  const checkMembershipStatus = () => {
    // This would typically check with your backend or localStorage
    // For now, we'll use a simple localStorage approach
    const membership = localStorage.getItem('userMembership');
    return membership === 'true';
  };

  // Update the addToCart function to use member price if available and user has membership
  const addToCart = (product, variant = null, quantity = 1) => {
    const isMember = checkMembershipStatus();

    const cartItem = variant
      ? {
        id: `${product._id || product.id}-${variant._id || variant.id}`,
        productId: product._id || product.id,
        variantId: variant._id || variant.id,
        name: product.productName || product.name,
        price: isMember && variant.memberPrice
          ? variant.memberPrice
          : (variant.discountPrice > 0 ? variant.discountPrice : variant.originalPrice),
        originalPrice: variant.originalPrice,
        memberPrice: variant.memberPrice, // Store member price for reference
        image: product.image,
        quantity,
        brand: product.brandName || product.brand,
        rating: product.rating || 0,
        reviews: product.reviews,
        size: variant.size || product.size,
        flavor: variant.flavor || product.flavor,
        isMembership: product.isMembership || false
      }
      : {
        ...product,
        price: isMember && product.memberPrice
          ? product.memberPrice
          : (product.discountPrice > 0 ? product.discountPrice : product.originalPrice),
        isMembership: product.isMembership || false
      };

    dispatch({
      type: 'ADD_TO_CART',
      payload: cartItem
    });
  };

  // Add a function to update membership status
  const updateMembershipStatus = (status) => {
    localStorage.setItem('userMembership', status.toString());
    // You might want to trigger a re-render or update state here
  };

  const updateQuantity = (id, newQuantity) => {
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { id, newQuantity }
    });
  };

  const removeFromCart = (id) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: { id } });
  };

  const addToWishlist = (product) => {
    setWishlist(prevWishlist => {
      const isAlreadyInWishlist = prevWishlist.some(item =>
        item.id === product.id || item._id === product._id
      );

      if (!isAlreadyInWishlist) {
        return [...prevWishlist, product];
      }
      return prevWishlist;
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlist(prevWishlist =>
      prevWishlist.filter(item => item.id !== productId && item._id !== productId)
    );
  };

  const isInWishlist = (productId) => {
    return wishlist.some(item => item.id === productId || item._id === productId);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        cartCount,
        wishlistCount,
        addToCart,
        addToWishlist,
        removeFromWishlist,
        updateQuantity,
        removeFromCart,
        isInWishlist,
        updateMembershipStatus
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);