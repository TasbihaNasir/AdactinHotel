class Basepage{
    constructor(page){
        this.page=page;

    }
    async navigate(url){
        await this.page.goto(url);

    }
    async acceptAlert(){
        this.page.once('dialog', async(dialog) => {
            await dialog.accept();
        });

    }
}
export default Basepage;
