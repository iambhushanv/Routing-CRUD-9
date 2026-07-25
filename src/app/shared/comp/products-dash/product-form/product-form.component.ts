import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Iproducts } from 'src/app/shared/models/products';
import { ProductsService } from 'src/app/shared/services/products.service';
import { SnackBarService } from 'src/app/shared/services/snack-bar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {

  productForm !: FormGroup
  isInEditMode : boolean = false
  editId !: string
  editObj !: Iproducts
  disableUpdateBtn : boolean = false

  constructor(
    private _productService : ProductsService,
    private _snackBar : SnackBarService,
    private _router : Router,
    private _route : ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.createProductForm()
    this.patchData()
    this.canReturnHandler()
  }

  createProductForm(){
    this.productForm = new FormGroup({
      pname : new FormControl(null, [Validators.required]),
      pstatus : new FormControl('In-Progress'),
      canReturn : new FormControl(1)
    })
  }

  onAdd(){
    if(this.productForm.invalid){
      this.productForm.markAllAsTouched()
    }else{
      let newProduct : Iproducts = {...this.productForm.value, pid : Date.now().toString()}
      this._productService.onAdd(newProduct)
      .subscribe({
        next : res => {
          this._snackBar.openSnackBar(res.msg)
          this._router.navigate(['products'])
        },
        error : err => {
          this._snackBar.openSnackBar(err.msg)
        }
      })
    }
  }

   get formControls(){
    return this.productForm.controls  
  }

  patchData(){
    this.editId = this._route.snapshot.paramMap.get('id')!
    if(this.editId){
      this.isInEditMode = true
      this._productService.fetchProductById(this.editId)
      .subscribe({
        next: res => {
          this.editObj = res
          this.productForm.patchValue(this.editObj)
        }
      })
    }
  }
  
  canReturnHandler(){
    this._route.queryParams.subscribe(res => {
      if(res['cr'] == 0){
         this.productForm.disable()
        this.disableUpdateBtn = true 
      }else{
         this.disableUpdateBtn = false
        this.productForm.enable()
      }
    })
  }

  onUpdate(){
    if(this.productForm.invalid){
      this.productForm.markAllAsTouched()
    }else{
      let updatedObj: Iproducts = {...this.productForm.value, pid : this.editId}
      this._productService.onUPdate(updatedObj)
      .subscribe({
        next: res => {
          this._snackBar.openSnackBar(res.msg)
          this.isInEditMode = false
          this.productForm.reset()
          this._router.navigate(['products', updatedObj.pid],
            {queryParams : {cr : updatedObj.canReturn}}
          )
        },
        error: err => {
          this._snackBar.openSnackBar(err.msg)
        }
      })
    }
  }

}
