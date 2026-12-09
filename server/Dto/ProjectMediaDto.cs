namespace VintyDev.Api.Dto;

// Minimal DTO shaping the JSON returned by the API
public class ProjectMediaDto
{
	public string Url { get; init; } = string.Empty;
	public string? Caption { get; init; }
	public string Kind { get; init; } = string.Empty;
}
