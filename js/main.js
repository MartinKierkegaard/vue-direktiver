const app = Vue.createApp({
    data() {
        return {
            intro: 'Welcome to my Vue template',
            fornavn: 'Lars',
            efternavn: 'Hansen',
            vis_efternavn: false,
            personer: [
                { fornavn: 'Lars',efternavn: 'Hansen'}, 
                { fornavn: 'Peter', efternavn: 'Jensen'}, 
                { fornavn: 'Jan', efternavn: 'Olsen'}, 
                { fornavn: 'Bo', efternavn: 'Poulsen'},
                ],
                tal_a:5,
                tal_b:10
        }
    },
    methods: {
        myMethod(){

        },
        vis(){
            this.vis_efternavn =!this.vis_efternavn;
            console.log(this.vis_efternavn);
        },
        AddPerson(){
            this.personer.push({fornavn: this.fornavn, efternavn: this.efternavn});
            //  this.fornavn = '';
        }   
    },
    computed: {
        myComputed() {
            return ''
        },
        
    }
})
