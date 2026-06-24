import { Injectable } from '@angular/core';
import { Iproducts, Ires } from '../models/products';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

   productsArr: Array<Iproducts> = [
  {
    pname: 'OnePlus X50',
    pid: '123',
    pstatus: 'In-Progress',
    canReturn: 1
  },
  {
    pname: 'Samsung TV',
    pid: '124',
    pstatus: 'Dispatched',
    canReturn: 1
  },
  {
    pname: 'Iphone 15',
    pid: '125',
    pstatus: 'Delivered',
    canReturn: 0
  }
];

  constructor() { }

  fetchProducts(): Observable<Iproducts[]>{
    return of(this.productsArr)
  }

  onAdd(obj: Iproducts): Observable<Ires<Iproducts>>{
    this.productsArr.unshift(obj)
    return of({
      msg: `The new product with id ${obj.pid} is added successfully !!!`,
      data : obj
    })
  }

  fetchProductById(id: string): Observable<Iproducts>{
    let obj = this.productsArr.find(p => p.pid === id)!
   return of(obj)

  }

  onUPdate(obj: Iproducts):Observable<Ires<Iproducts>>{
    let getIndex = this.productsArr.findIndex(p => p.pid === obj.pid)
    this.productsArr[getIndex] = obj
      return of({
      msg: `The product with id ${obj.pid} is updated successfully !!!`,
      data : obj
    })
  }

  onRemove(id: string){
    let getIndex = this.productsArr.findIndex(p => p.pid === id)
    let arr = this.productsArr.splice(getIndex, 1)
     return of({
      msg: `The product with id ${arr[0].pid} is removed successfully !!!`,
      data : arr[0]
    })
  }

}
