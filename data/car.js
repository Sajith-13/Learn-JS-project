class Car {
    #brand;
    #model;
    speed;
    trunk;

    constructor(carDetaile) {
        this.speed = 0;
        this.#brand = carDetaile.brand;
        this.#model = carDetaile.model;
    }

    displayInfo() {
        console.log(`${this.#brand} ${this.#model}, Speed: ${this.speed} km/h`)
    }

    go() {
        if(this.trunk){
            console.log('Trunk is open so no starting')
            return;
        } else if(this.speed >= 200){
            alert('speed over 200');
            return;
        }
        this.speed += 5;
    }

    break(){
        if(this.speed <= 0){
            alert('speed is already 0');
            return;
        }
        this.speed -= 5;
    }

    isTrunkOpen(){
        if(this.trunk){
            console.log('trunk is open');
        } else {
            console.log('Trunk is closed');
        }
    }

    openTrunk(){
        if(this.speed){
            console.log('car is moving so no opening trunk')
            return;
        }
        this.trunk = 1;
    }

    closeTrunk(){
        this.trunk = 0;
    }
}

class RaceCar extends Car {
    acceleration;

    constructor(raceCarDetails){
        super(raceCarDetails);
        this.acceleration = raceCarDetails.acceleration;
    }

    go(){
        if(this.trunk){
            console.log('Trunk is open so no starting')
            return;
        } else if(this.speed >= 300){
            alert('speed over 300');
            return;
        }
        this.speed += this.acceleration;
    }
    
    isTrunkOpen(){
        console.log('There is no Turnk inRace Car');
    }

    openTrunk(){
        console.log('There is no Turnk inRace Car');
    }

    closeTrunk(){
        console.log('There is no Turnk inRace Car');
    }
}

const Tcar = new RaceCar({
    brand : 'Toyota',
    model : 'Corolla',
    acceleration : 6
    
});

const Ecar = new RaceCar({
    brand : 'Tesla',
    model : 'Model 3',
    acceleration : 1
});


Tcar.displayInfo();
Ecar.displayInfo();

Tcar.go();
Tcar.go();
Tcar.displayInfo();
Tcar.openTrunk();
Tcar.displayInfo();

Ecar.openTrunk();
Ecar.displayInfo();
Ecar.go();
Ecar.closeTrunk();
Ecar.displayInfo();
Ecar.go();
Ecar.displayInfo();
