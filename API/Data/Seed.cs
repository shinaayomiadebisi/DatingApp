using System;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using API.Entities;
using Microsoft.EntityFrameworkCore;

namespace API.Data;

public class Seed
{
  public static async Task SeedUsers(DataContext context)
  {
    if(await context.Users.AnyAsync()) return;

    // This helps the photo url not to be null, due to seed lowercase url and class PascalCase Url to merge
    var options = new JsonSerializerOptions { PropertyNameCaseInsensitive = true };

    var userData = await System.IO.File.ReadAllTextAsync("Data/UserSeedData.json");
    var users = JsonSerializer.Deserialize<List<AppUser>>(userData, options);
    foreach (var user in users)
    {
      using var hmac = new HMACSHA512();

      user.UserName = user.UserName.ToLower();
      user.PasswordHash = hmac.ComputeHash(Encoding.UTF8.GetBytes("Pa$$w0rd"));
      user.PasswordSalt = hmac.Key;

      context.Users.Add(user);
    }

    await context.SaveChangesAsync();
  }
}
