using Application.Interfaces;
using System.Net.Http.Json;

namespace Application.Services
{
    public class FrankfurterCurrencyService: ICurrencyService
    {
        private readonly HttpClient _httpClient;

        public FrankfurterCurrencyService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task<decimal> GetEurExchangeRateAsync()
        {
            var response = await _httpClient.GetFromJsonAsync<FrankfurterResponse>(
                "https://api.frankfurter.dev/v1/latest?from=HUF&to=EUR");

            if(response == null)
            {
                throw new Exception("Frankfurter API is not working correctly.");
            }
            return response.Rates["EUR"];
        }
    }

    public class FrankfurterResponse
    {
        public string Base { get; set; } = String.Empty;
        public Dictionary<string, decimal> Rates { get; set; } = new Dictionary<string, decimal>();
    }
}
