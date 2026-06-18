namespace Application.Interfaces
{
    public interface ICurrencyService
    {
        Task<decimal> GetEurExchangeRateAsync();
    }
}
