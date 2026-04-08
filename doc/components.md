# Component Reference

Components follow **Atomic Design** — atoms → molecules → organisms → templates.

---

## Atoms

Small, single-responsibility UI primitives. Each lives in `src/components/atoms/<Name>/`.

### Button

```tsx
import { Button } from '@/components/atoms/Button/Button';

<Button variant="primary" size="md" onClick={fn}>Save</Button>
<Button variant="danger" isLoading>Deleting…</Button>
<Button variant="icon" leftIcon={<Icon />} />
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger' \| 'icon'` | `'primary'` | Visual style |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button size |
| `isLoading` | `boolean` | `false` | Shows spinner, disables button |
| `leftIcon` | `ReactNode` | — | Icon before label |
| `rightIcon` | `ReactNode` | — | Icon after label |

---

### Input

```tsx
import { Input } from '@/components/atoms/Input/Input';

<Input label="URL" required error={errors.url} hint="Must start with https://" />
```

| Prop | Type | Description |
|------|------|-------------|
| `label` | `string` | Accessible label |
| `error` | `string` | Error message (triggers `aria-invalid`) |
| `hint` | `string` | Helper text shown below input |
| `leftIcon` | `ReactNode` | Icon inside left edge |
| `rightIcon` | `ReactNode` | Icon inside right edge |

---

### Textarea

```tsx
<Textarea label="Description" charCount={text.length} maxCharCount={300} />
```

Same props as `Input` plus `charCount` and `maxCharCount` for a live character counter.

---

### Select

```tsx
<Select
  label="Category"
  options={[{ value: 'Technology', label: 'Technology' }]}
  value={category}
  onChange={e => setCategory(e.target.value)}
/>
```

---

### Badge

```tsx
<Badge variant="primary">Technology</Badge>
<Badge color="#4f46e5" removable onRemove={() => removeTag('react')}>#react</Badge>
```

| Prop | Type | Description |
|------|------|-------------|
| `variant` | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger'` | Preset colour |
| `color` | `string` | Custom hex override |
| `removable` | `boolean` | Shows × button |
| `onRemove` | `() => void` | Called when × is clicked |

---

## Molecules

Composed from atoms.

### BookmarkCard

Renders a single bookmark. Exposes edit, delete, and favorite actions that appear on hover.

```tsx
<BookmarkCard
  bookmark={bm}
  viewMode="grid"
  onDelete={id => deleteBookmark(id)}
  onEdit={bm => openEditForm(bm)}
  onToggleFavorite={id => toggleFavorite(id)}
/>
```

### SearchBar

Controlled text input with clear button.

```tsx
<SearchBar value={query} onChange={setQuery} />
```

### CategoryFilter

Horizontal pill list for category filtering.

```tsx
<CategoryFilter selected={selectedCategory} onChange={setSelectedCategory} />
```

---

## Organisms

### Header

Sticky top bar with branding, search, and "Add Bookmark" button.  
Reads `totalCount` and `favoriteCount` from context.

### Toolbar

Sits below the header. Contains `CategoryFilter`, favorites toggle, sort dropdown, and grid/list view switcher.

### BookmarkForm

Full add/edit form with field-level validation. Supports tag management.

### BookmarkList

Renders the filtered list or an appropriate empty state.

### Modal

Accessible dialog (`role="dialog" aria-modal`). Closes on Escape or backdrop click. Traps scroll.

---

## Templates

### BookmarksPage

Orchestrates the full page: `Header → Toolbar → BookmarkList → Modal`.  
Manages `isFormOpen` and `editingBookmark` local state; delegates all data operations to context.
