import { useState, useEffect, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { FiEdit2, FiTrash2, FiEye } from 'react-icons/fi'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import { useFilter, usePagination } from '../../hooks/usePagination'
import { ITEMS_PER_PAGE } from '../../utils/constants'
import { sortByName } from '../../utils/helpers'
import PageHeader from './PageHeader'
import SearchBar from './Search'
import FilterBar from './Filter'
import Table from './Table'
import Pagination from './Pagination'
import Modal from './Modal'
import Drawer from './Drawer'
import Button from './Button'
import Badge from './Badge'
import EmptyState from './EmptyState'
import { PageLoader } from './Loader'

export default function CrudModule({
  title = 'Records',
  subtitle,
  showHeader = true,
  collection,
  columns,
  searchFields = ['name'],
  filters = [],
  formFields = [],
  defaultValues = {},
  getFormDefaults,
  entityName = 'Item',
  sortBy = 'name',
  dataFilter,
  readOnly = false,
  hideActions = false,
  onRowClick,
  searchPlaceholder,
}) {
  const { data, addItem, updateItem, deleteItem } = useData()
  const { user } = useAuth()
  const rawItems = data[collection] || []
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [viewing, setViewing] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const items = useMemo(() => {
    let result = dataFilter ? dataFilter(rawItems, { user, data }) : rawItems
    if (sortBy) result = sortByName(result, sortBy)
    return result
  }, [rawItems, dataFilter, user, data, sortBy])

  const initialFilters = filters.reduce((acc, f) => ({ ...acc, [f.key]: 'all' }), {})
  const { search, setSearch, filters: filterValues, updateFilter, clearFilters, filteredItems } = useFilter(items, searchFields, initialFilters)
  const { currentPage, totalPages, paginatedItems, goToPage, resetPage } = usePagination(filteredItems, ITEMS_PER_PAGE)

  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues })
  const isReadOnly = readOnly || hideActions

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    resetPage()
  }, [search, filterValues])

  const openCreate = () => {
    if (isReadOnly) return
    setEditing(null)
    reset(defaultValues)
    setModalOpen(true)
  }

  const openEdit = (item) => {
    if (isReadOnly) return
    setEditing(item)
    reset(getFormDefaults ? getFormDefaults(item) : item)
    setModalOpen(true)
  }

  const openView = (item) => {
    if (onRowClick) {
      onRowClick(item)
      return
    }
    setViewing(item)
    setDrawerOpen(true)
  }

  const onSubmit = (formData) => {
    if (isReadOnly) return
    if (editing) {
      updateItem(collection, editing.id, formData)
      toast.success(`${entityName} updated successfully`)
    } else {
      addItem(collection, formData)
      toast.success(`${entityName} created successfully`)
    }
    setModalOpen(false)
    reset(defaultValues)
  }

  const handleDelete = () => {
    if (deleteConfirm) {
      deleteItem(collection, deleteConfirm.id)
      toast.success(`${entityName} deleted successfully`)
      setDeleteConfirm(null)
    }
  }

  const actionColumn = !isReadOnly ? {
    key: 'actions',
    label: 'Actions',
    className: 'w-32',
    render: (row) => (
      <div className="flex items-center gap-1">
        <button type="button" onClick={(e) => { e.stopPropagation(); openView(row) }} className="p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 text-primary transition-colors" title="View">
          <FiEye size={16} />
        </button>
        <button type="button" onClick={(e) => { e.stopPropagation(); openEdit(row) }} className="p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 text-primary transition-colors" title="Edit">
          <FiEdit2 size={16} />
        </button>
        <button type="button" onClick={(e) => { e.stopPropagation(); setDeleteConfirm(row) }} className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-danger transition-colors" title="Delete">
          <FiTrash2 size={16} />
        </button>
      </div>
    ),
  } : null

  const tableColumns = actionColumn ? [...columns, actionColumn] : columns

  if (loading) return <PageLoader />

  return (
    <div>
      {showHeader && title ? (
        <PageHeader
          title={title}
          subtitle={subtitle}
          onAction={isReadOnly ? undefined : openCreate}
          actionLabel={isReadOnly ? undefined : `Add ${entityName}`}
        />
      ) : !showHeader && !isReadOnly ? (
        <div className="flex justify-end mb-4">
          <Button onClick={openCreate}>Add {entityName}</Button>
        </div>
      ) : null}

      <div className="bg-card rounded-2xl border border-border p-4 lg:p-6 shadow-soft">
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder={searchPlaceholder || `Search ${title.toLowerCase()}...`}
            className="flex-1"
          />
          {filters.length > 0 && (
            <FilterBar filters={filters} values={filterValues} onChange={updateFilter} onClear={clearFilters} />
          )}
        </div>

        {filteredItems.length === 0 ? (
          <EmptyState title={`No ${title.toLowerCase()} found`} onAction={isReadOnly ? undefined : openCreate} actionLabel={isReadOnly ? undefined : `Add ${entityName}`} />
        ) : (
          <>
            <Table columns={tableColumns} data={paginatedItems} onRowClick={openView} />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={goToPage}
              totalItems={filteredItems.length}
              itemsPerPage={ITEMS_PER_PAGE}
            />
          </>
        )}
      </div>

      {!isReadOnly && (
        <>
          <Modal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            title={editing ? `Edit ${entityName}` : `Add ${entityName}`}
            footer={
              <>
                <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
                <Button onClick={handleSubmit(onSubmit)}>{editing ? 'Update' : 'Create'}</Button>
              </>
            }
          >
            <form className="space-y-4">
              {formFields.map((field) => (
                <div key={field.name}>
                  {field.type === 'select' ? (
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-medium">{field.label}</label>
                      <select
                        {...register(field.name, { required: field.required })}
                        className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                        defaultValue={field.defaultValue}
                      >
                        <option value="">Select...</option>
                        {field.options?.map((opt) => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                      {errors[field.name] && <p className="text-xs text-danger">Required</p>}
                    </div>
                  ) : field.type === 'textarea' ? (
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-medium">{field.label}</label>
                      <textarea
                        {...register(field.name, { required: field.required })}
                        rows={3}
                        className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                      />
                    </div>
                  ) : (
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-medium">{field.label}</label>
                      <input
                        type={field.type || 'text'}
                        {...register(field.name, { required: field.required, valueAsNumber: field.type === 'number' })}
                        className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                      />
                      {errors[field.name] && <p className="text-xs text-danger">Required</p>}
                    </div>
                  )}
                </div>
              ))}
            </form>
          </Modal>

          <Drawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} title={`${entityName} Details`}>
            {viewing && (
              <div className="space-y-4">
                {columns.map((col) => (
                  <div key={col.key} className="border-b border-border pb-3">
                    <p className="text-xs text-text-secondary uppercase tracking-wide">{col.label}</p>
                    <div className="text-sm font-medium text-text-primary mt-1">
                      {col.render ? col.render(viewing) : viewing[col.key]}
                    </div>
                  </div>
                ))}
                <div className="flex gap-2 pt-4">
                  <Button variant="outline" onClick={() => { setDrawerOpen(false); openEdit(viewing) }}>Edit</Button>
                  <Button variant="danger" onClick={() => { setDrawerOpen(false); setDeleteConfirm(viewing) }}>Delete</Button>
                </div>
              </div>
            )}
          </Drawer>

          <Modal
            isOpen={!!deleteConfirm}
            onClose={() => setDeleteConfirm(null)}
            title="Confirm Delete"
            size="sm"
            footer={
              <>
                <Button variant="ghost" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
                <Button variant="danger" onClick={handleDelete}>Delete</Button>
              </>
            }
          >
            <p className="text-text-secondary">
              Are you sure you want to delete this {entityName.toLowerCase()}? This action cannot be undone.
            </p>
          </Modal>
        </>
      )}

      {isReadOnly && (
        <Drawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} title={`${entityName} Details`}>
          {viewing && (
            <div className="space-y-4">
              {columns.map((col) => (
                <div key={col.key} className="border-b border-border pb-3">
                  <p className="text-xs text-text-secondary uppercase tracking-wide">{col.label}</p>
                  <div className="text-sm font-medium text-text-primary mt-1">
                    {col.render ? col.render(viewing) : viewing[col.key]}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Drawer>
      )}
    </div>
  )
}

export { Badge }
