export const valideURLConvert = (name: string | undefined): string | undefined => {
  const url = name
    ?.toString()
    .replaceAll(" ", "-")
    .replaceAll(",", "-")
    .replaceAll("&", "-")
  return url
}
