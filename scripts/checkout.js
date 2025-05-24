import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
//import '../data/cart-class.js';
//import '../data/backend-practice.js';
import { loadProducts,loadProductsFetch } from "../data/products.js";
import { loadCart } from "../data/cart.js";


async function loadPage()
{
  try{
    //throw 'error1';
      await loadProductsFetch();

      const value = await new Promise((resolve,reject)=>
      {
        //throw 'error1'; reject is the funtion
        loadCart(()=>
        {
          //reject('error1');
          resolve();
        });
      });
    }
    catch(error)
    {
      console.log('unexpected error. Please try again later.');
    }

  renderOrderSummary();
  renderPaymentSummary();
}

loadPage();

/*
Promise.all([


  loadProductsFetch(),
  new Promise((resolve)=>
  {
    loadCart(()=>
    {
      resolve();
    });
  })

]).then( (values) =>
{
  console.log(values);
  renderOrderSummary();
  renderPaymentSummary();
});
*/ 
/*

new Promise((resolve)=>
{
  //built in class and function should be given and it get executed immediately
  //console.log('promise');
  loadProducts(()=>
  {
    resolve('value1');
  });

}).then((value)=>
{
  console.log(value);

  return new Promise((resolve)=>
  {
    loadCart(()=>
    {
      resolve();
    });
  });

}).then(()=>
{
    renderOrderSummary();
    renderPaymentSummary();
});


/*
loadProducts(() =>
{
  loadCart(() =>
  {
    renderOrderSummary();
    renderPaymentSummary();
  });
});
*/


