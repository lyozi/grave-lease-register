using System.Net;
using System.Net.Http.Json;
using System.Text;

namespace GraveLeases.Api.Tests;

/// <summary>Requests the website itself never sends.</summary>
public class RequestTests : ApiTest
{
    private record RefusalJson(string Code);

    [Theory]
    [InlineData("/api/login", "{")] // not JSON
    [InlineData("/api/login", """{ "name": 1 }""")] // a field of the wrong type
    [InlineData("/api/login", "null")]
    [InlineData("/api/graves/1/leases", "{")]
    [InlineData("/api/graves/1/leases", """{ "leaseholder": "Minta Anna", "start": 20261201 }""")]
    public async Task Request_that_cannot_be_read_is_refused_with_a_code(string address, string body)
    {
        var client = StartApp().CreateClient();
        await LogIn(client, "manager");

        var response = await client.PostAsync(address, new StringContent(body, Encoding.UTF8, "application/json"));

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Equal(new RefusalJson("requestInvalid"), await response.Content.ReadFromJsonAsync<RefusalJson>());
    }
}
