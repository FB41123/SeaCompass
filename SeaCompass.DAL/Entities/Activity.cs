namespace SeaCompass.DAL.Entities
{
    public class Activity
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string ? ProviderName { get; set; }
        public string ? ContactNumber { get; set; }
        public decimal? Price { get; set; }
        public int BeachId { get; set; }

        public virtual Beach ? Beach { get; set; }
    }
}