import { Component, OnInit } from '@angular/core';
import { Iproducts } from '../../models/products';
import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'app-products-dash',
  templateUrl: './products-dash.component.html',
  styleUrls: ['./products-dash.component.scss']
})
export class ProductsDashComponent implements OnInit {
  getProductsArr !: Array<Iproducts>

  constructor(
    private _productService : ProductsService
  ) { }

  ngOnInit(): void {
    this.fetchProducts()
  }

  fetchProducts(){
    this._productService.fetchProducts()
    .subscribe({
      next: res => {
        this.getProductsArr = res
      },
      error : err => {
        console.log(err);
        
      }
    })
  }

  
  trackByFun(index: number, product : Iproducts){
    return product.pid
  }

}
