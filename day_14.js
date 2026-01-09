// classes and oop

class Car {

    color= "Red"
    engineSize = "2000cc"
    topSpeed = 250

}

// define an object
class Sale {
    id = 1
    amountDue = 56000
    purchaseDate
    isCreditSale = true

    constructor(id,amountDue,purchaseDate,isCreditSale){
        this.id = id
        this.amountDue=amountDue
        this.purchaseDate=purchaseDate
        this.isCreditSale=isCreditSale
    }

}

// initialise our objects
let sale1 = new Sale(1,4500,new Date("2026-01-06"),true)
let sale2 = new Sale(2,56000,new Date("2026-01-10"),false)


// console.log(sale1)
// console.log(sale2)



class ProcurementRecord {

    name
    tonnage
    totalCost
    unitCost

    constructor(name,tonnage,totalCost,purchaseDate){
        this.name = name
        this.tonnage = tonnage
        this.totalCost = totalCost
        this.purchaseDate = purchaseDate
    }

    calculateUnitCost(){
        if(this.tonnage===0){
            throw new Error("Tonnage cannot be zero")
        }
        this.unitCost = this.totalCost/this.tonnage
        return this.unitCost
    }


    save(){
        //save the records to the database
        function mockSave2Db(tableName,nameOfProduct,tonnage,totalCost){
            console.log(`We are mocking the product ${nameOfProduct} as save to the database`)
        }

        //mocked save
        mockSave2Db("products",this.name,this.tonnage,this.totalCost)
    }



}

let product1 = new ProcurementRecord("Maize",5000,2000000,new Date("2026-01-06"))
let product2 = new ProcurementRecord("Wheat",5000,2000000,new Date("2026-01-06"))


try {
    console.log(product1.calculateUnitCost())
    console.log(product2.calculateUnitCost())

    product1.save()
    product2.save()

} catch (error) {
    console.log(error.message)
}



