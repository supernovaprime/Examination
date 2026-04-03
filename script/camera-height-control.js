AFRAME.registerComponent('camera-height-control', {
    schema: {
        defaultHeight: { type: 'number', default: 4 },
        speed: { type: 'number', default: 0.5 },
        minHeight: { type: 'number', default: 0 },
        maxHeight: { type: 'number', default: 200 }
    },

    init: function () {
        // Will set height in play() after camera is fully initialized
        this.initialHeight = null;
        this.currentHeight = null;
        this.defaultHeight = null;

        this.handleKeyDown = this.handleKeyDown.bind(this);
        this.handleKeyUp = this.handleKeyUp.bind(this);

        document.addEventListener('keydown', this.handleKeyDown);
        document.addEventListener('keyup', this.handleKeyUp);

        this.keys = {
            z: false,
            x: false
        };
    },

    play: function () {
        // Get initial height from camera's actual position after initialization
        const pos = this.el.getAttribute('position');
        this.currentHeight = pos ? pos.y : this.data.defaultHeight;
        this.defaultHeight = this.currentHeight;
        
        console.log('camera-height-control: initial height =', this.currentHeight);
        
        // Preserve current X and Z from wasd-controls
        this.currentX = pos ? pos.x : 0;
        this.currentZ = pos ? pos.z : 0;
    },

    handleKeyDown: function (evt) {
        const key = evt.key.toLowerCase();
        if (key === 'z') {
            this.keys.z = true;
        } else if (key === 'x') {
            this.keys.x = true;
        } else if (key === 'r') {
            this.resetHeight();
        }
    },

    handleKeyUp: function (evt) {
        const key = evt.key.toLowerCase();
        if (key === 'z') {
            this.keys.z = false;
        } else if (key === 'x') {
            this.keys.x = false;
        }
    },

    resetHeight: function () {
        this.currentHeight = this.defaultHeight;
        this.updatePosition();
    },

    updatePosition: function () {
        // Get current X and Z from wasd-controls (object3D position)
        const object3DPos = this.el.object3D.position;
        this.currentX = object3DPos.x;
        this.currentZ = object3DPos.z;
        
        this.el.setAttribute('position', {
            x: this.currentX,
            y: this.currentHeight,
            z: this.currentZ
        });
    },

    tick: function () {
        let changed = false;

        if (this.keys.z) {
            this.currentHeight += this.data.speed;
            if (this.currentHeight > this.data.maxHeight) {
                this.currentHeight = this.data.maxHeight;
            }
            changed = true;
        }

        if (this.keys.x) {
            this.currentHeight -= this.data.speed;
            if (this.currentHeight < this.data.minHeight) {
                this.currentHeight = this.data.minHeight;
            }
            changed = true;
        }

        if (changed) {
            this.updatePosition();
        }
    },

    remove: function () {
        document.removeEventListener('keydown', this.handleKeyDown);
        document.removeEventListener('keyup', this.handleKeyUp);
    }
});
