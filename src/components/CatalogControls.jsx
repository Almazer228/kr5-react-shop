import { Box, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material';

const categories = [
  { value: 'all', label: 'Все категории' },
  { value: 'audio', label: 'Наушники' },
  { value: 'laptop', label: 'Ноутбуки' },
  { value: 'video', label: 'Видеокарты' }
];

export default function CatalogControls({
  searchQuery, selectedCategory, sortType,
  onSearchChange, onCategoryChange, onSortChange
}) {
  return (
    <Box component="section" aria-label="Управление каталогом" className="catalog-controls">
      <TextField
        label="Поиск по названию"
        type="search"
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Например, AirPods"
        fullWidth
      />
      <FormControl fullWidth>
        <InputLabel id="category-select-label">Категория</InputLabel>
        <Select
          labelId="category-select-label"
          id="category-select"
          value={selectedCategory}
          label="Категория"
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          {categories.map((category) => (
            <MenuItem key={category.value} value={category.value}>{category.label}</MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl fullWidth>
        <InputLabel id="sort-select-label">Сортировка</InputLabel>
        <Select
          labelId="sort-select-label"
          id="sort-select"
          value={sortType}
          label="Сортировка"
          onChange={(event) => onSortChange(event.target.value)}
        >
          <MenuItem value="default">По умолчанию</MenuItem>
          <MenuItem value="price-asc">Сначала дешевле</MenuItem>
          <MenuItem value="price-desc">Сначала дороже</MenuItem>
          <MenuItem value="title-asc">По названию А–Я</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
