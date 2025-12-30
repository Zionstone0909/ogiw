
import React, { useState } from 'react';
import { Plus, Trash2, Printer, Save, ArrowLeft, Truck, Box, Car, Wrench, Container as ContainerIcon, AlertCircle } from 'lucide-react';

interface TradeFormViewProps {
  category: string;
  onCancel: () => void;
}

type ItemType = 'container' | 'truck' | 'car' | 'equipment' | 'lorry' | 'bulk';

interface TradeItem {
  id: string;
  type: ItemType;
  data: any;
}

export const TradeFormView: React.FC<TradeFormViewProps> = ({ category, onCancel }) => {
  const [formData, setFormData] = useState({
    escort: { name: '', svcNo: '', phone: '' },
    enforcement: { name: '', svcNo: '', phone: '' }
  });

  const [items, setItems] = useState<TradeItem[]>([]);
  const [selectedType, setSelectedType] = useState<ItemType>('container');
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [globalError, setGlobalError] = useState<string | null>(null);

  const handleCommonChange = (section: 'escort' | 'enforcement', field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
  };

  const addItem = () => {
    const newItem: TradeItem = {
      id: Math.random().toString(36).substr(2, 9),
      type: selectedType,
      data: {}
    };
    setItems([...items, newItem]);
    setGlobalError(null);
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
    const newErrors = { ...errors };
    delete newErrors[id];
    setErrors(newErrors);
  };

  const updateItemData = (id: string, field: string, value: string) => {
    setItems(items.map(item => {
      if (item.id === id) {
        return { ...item, data: { ...item.data, [field]: value } };
      }
      return item;
    }));
    
    if (errors[id]?.includes(field)) {
      setErrors(prev => ({
        ...prev,
        [id]: prev[id].filter(f => f !== field)
      }));
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const validate = () => {
    const newErrors: Record<string, string[]> = {};
    let hasError = false;

    if (items.length === 0) {
      setGlobalError("Please add at least one item to the manifest.");
      return false;
    }

    items.forEach(item => {
      const itemErrors: string[] = [];
      
      if (item.type === 'container') {
        if (!item.data.containerNumber) itemErrors.push('containerNumber');
        if (!item.data.sealNumber) itemErrors.push('sealNumber');
      } else if (['truck', 'car', 'equipment', 'lorry'].includes(item.type)) {
        if (!item.data.vin) itemErrors.push('vin');
      }
      
      if (itemErrors.length > 0) {
        newErrors[item.id] = itemErrors;
        hasError = true;
      }
    });

    setErrors(newErrors);
    
    if (hasError) {
      setGlobalError("Please fill in all required fields marked with (*).");
    } else {
      setGlobalError(null);
    }
    
    return !hasError;
  };

  const handleSubmit = () => {
    if (validate()) {
      const confirmed = window.confirm("Manifest is valid and ready. Submit entry?");
      if (confirmed) {
        onCancel();
      }
    }
  };

  const getInputClass = (itemId: string, field: string) => {
    const hasError = errors[itemId]?.includes(field);
    return `block w-full px-3 py-2 border ${hasError ? 'border-red-500 focus:ring-red-500 bg-red-50 dark:bg-red-900/10' : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500 bg-white dark:bg-gray-800'} rounded-md text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:ring-1 dark:text-white transition-colors`;
  };

  const renderItemFields = (item: TradeItem) => {
    const { type, data, id } = item;

    switch (type) {
      case 'container':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input 
              placeholder="Container Number *" 
              className={getInputClass(id, 'containerNumber')} 
              onChange={e => updateItemData(id, 'containerNumber', e.target.value)} 
            />
            <input 
              placeholder="Seal Number *" 
              className={getInputClass(id, 'sealNumber')} 
              onChange={e => updateItemData(id, 'sealNumber', e.target.value)} 
            />
            <select className={getInputClass(id, 'size')} onChange={e => updateItemData(id, 'size', e.target.value)}>
              <option value="">Select Size...</option>
              <option value="20ft">20ft</option>
              <option value="40ft">40ft</option>
            </select>
            <input placeholder="Body Type" className={getInputClass(id, 'bodyType')} onChange={e => updateItemData(id, 'bodyType', e.target.value)} />
            <input placeholder="Transport ID" className={getInputClass(id, 'transportId')} onChange={e => updateItemData(id, 'transportId', e.target.value)} />
            <input placeholder="Truck Model" className={getInputClass(id, 'truckModel')} onChange={e => updateItemData(id, 'truckModel', e.target.value)} />
            <input placeholder="Truck Plate Number" className={getInputClass(id, 'truckPlateNumber')} onChange={e => updateItemData(id, 'truckPlateNumber', e.target.value)} />
            <div className="md:col-span-3 border-t border-gray-100 dark:border-gray-700 pt-2 mt-2">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Driver Details</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input placeholder="Driver Name" className={getInputClass(id, 'driverName')} onChange={e => updateItemData(id, 'driverName', e.target.value)} />
                <input placeholder="Driver Phone" className={getInputClass(id, 'driverPhone')} onChange={e => updateItemData(id, 'driverPhone', e.target.value)} />
                <input placeholder="Driver License ID" className={getInputClass(id, 'driverLicense')} onChange={e => updateItemData(id, 'driverLicense', e.target.value)} />
              </div>
            </div>
          </div>
        );
      case 'truck':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select className={getInputClass(id, 'class')} onChange={e => updateItemData(id, 'class', e.target.value)}>
              <option value="">Select Class...</option>
              <option value="heavy">Heavy Truck</option>
              <option value="short">Short Truck</option>
            </select>
            <input placeholder="VIN *" className={getInputClass(id, 'vin')} onChange={e => updateItemData(id, 'vin', e.target.value)} />
            <select className={getInputClass(id, 'bodyType')} onChange={e => updateItemData(id, 'bodyType', e.target.value)}>
              <option value="">Select Body Type...</option>
              <option value="bucket">Bucket</option>
              <option value="flatbed">Flat Bed</option>
              <option value="openbox">Open Box</option>
              <option value="container">Container Body</option>
              <option value="refrigerated">Refrigerated Unit</option>
            </select>
            <input placeholder="Model" className={getInputClass(id, 'model')} onChange={e => updateItemData(id, 'model', e.target.value)} />
            <div className="md:col-span-3 border-t border-gray-100 dark:border-gray-700 pt-2 mt-2">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Driver Details</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input placeholder="Driver Name" className={getInputClass(id, 'driverName')} onChange={e => updateItemData(id, 'driverName', e.target.value)} />
                <input placeholder="Driver Phone" className={getInputClass(id, 'driverPhone')} onChange={e => updateItemData(id, 'driverPhone', e.target.value)} />
              </div>
            </div>
          </div>
        );
      case 'car':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select className={getInputClass(id, 'class')} onChange={e => updateItemData(id, 'class', e.target.value)}>
              <option value="">Select Class...</option>
              <option value="mini">Mini Car</option>
              <option value="sedan">Sedan</option>
              <option value="suv">SUV</option>
              <option value="pickup">Pick Up</option>
            </select>
            <input placeholder="VIN *" className={getInputClass(id, 'vin')} onChange={e => updateItemData(id, 'vin', e.target.value)} />
            <input placeholder="Model" className={getInputClass(id, 'model')} onChange={e => updateItemData(id, 'model', e.target.value)} />
          </div>
        );
      case 'equipment':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input placeholder="VIN *" className={getInputClass(id, 'vin')} onChange={e => updateItemData(id, 'vin', e.target.value)} />
            <select className={getInputClass(id, 'type')} onChange={e => updateItemData(id, 'type', e.target.value)}>
              <option value="">Select Type...</option>
              <option value="hiab">HIAB</option>
              <option value="reachstacker">ReachStacker</option>
              <option value="caterpillar">Caterpillar</option>
              <option value="milling">Milling Machine</option>
              <option value="others">Others</option>
            </select>
            <input placeholder="Model" className={getInputClass(id, 'model')} onChange={e => updateItemData(id, 'model', e.target.value)} />
          </div>
        );
      case 'lorry':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input placeholder="VIN *" className={getInputClass(id, 'vin')} onChange={e => updateItemData(id, 'vin', e.target.value)} />
            <input placeholder="Model" className={getInputClass(id, 'model')} onChange={e => updateItemData(id, 'model', e.target.value)} />
            <select className={getInputClass(id, 'type')} onChange={e => updateItemData(id, 'type', e.target.value)}>
              <option value="">Select Type...</option>
              <option value="standard">Standard</option>
              <option value="cooling">Cooling Unit</option>
            </select>
          </div>
        );
      case 'bulk':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input placeholder="Transport ID" className={getInputClass(id, 'transportId')} onChange={e => updateItemData(id, 'transportId', e.target.value)} />
            <input placeholder="Truck Plate Number" className={getInputClass(id, 'plateNo')} onChange={e => updateItemData(id, 'plateNo', e.target.value)} />
            <input placeholder="Model" className={getInputClass(id, 'model')} onChange={e => updateItemData(id, 'model', e.target.value)} />
            <input placeholder="Driver Name" className={getInputClass(id, 'driverName')} onChange={e => updateItemData(id, 'driverName', e.target.value)} />
          </div>
        );
      default:
        return null;
    }
  };

  const getItemIcon = (type: ItemType) => {
    switch (type) {
      case 'container': return <ContainerIcon size={18} />;
      case 'truck': return <Truck size={18} />;
      case 'car': return <Car size={18} />;
      case 'equipment': return <Wrench size={18} />;
      case 'lorry': return <Truck size={18} />;
      case 'bulk': return <Box size={18} />;
    }
  };

  const getRules = () => {
    if (category.includes('import')) return { days: 3, logic: 'Full Customs Duty + VAT' };
    if (category.includes('export')) return { days: 7, logic: 'NXP Form Required' };
    if (category.includes('transit')) return { days: 4, logic: 'ISRT Declaration & Bond' };
    if (category.includes('etls')) return { days: 3, logic: 'ETLS Levy (0.5%)' };
    return { days: 3, logic: 'Standard Processing' };
  };

  const rules = getRules();

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-20 print:pb-0 print:max-w-none">
      <div className="flex items-center justify-between print:hidden">
        <button 
          onClick={onCancel}
          className="flex items-center text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to List
        </button>
        <div className="flex items-center space-x-3">
          {globalError && (
             <div className="text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400 px-3 py-1.5 rounded-lg text-sm font-medium flex items-center animate-in fade-in slide-in-from-right-2">
                <AlertCircle size={16} className="mr-2" />
                {globalError}
             </div>
          )}
          <button 
            onClick={handlePrint}
            className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <Printer size={18} className="mr-2" /> Print Form
          </button>
          <button 
            onClick={handleSubmit}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Save size={18} className="mr-2" /> Submit Entry
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 print:shadow-none print:border-0 print:p-0">
        
        <div className="mb-8 border-b border-gray-200 dark:border-gray-700 pb-4">
          <div className="flex justify-between items-start">
             <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white uppercase tracking-tight">
                  {category.replace('/', ' ')} <span className="text-blue-600">Manifest</span>
                </h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1">Free Days: {rules.days} • Billing Logic: {rules.logic}</p>
             </div>
             <div className="text-right hidden print:block">
                <p className="text-sm font-bold">LogiTrack Pro System</p>
                <p className="text-xs text-gray-500">Date: {new Date().toLocaleDateString()}</p>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-700 print:border-gray-300 print:bg-white">
            <h3 className="font-bold text-gray-900 dark:text-white uppercase text-sm tracking-wider border-b border-gray-200 dark:border-gray-700 pb-2 mb-2">
              Escort Details
            </h3>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Customs Police Name</label>
              <input 
                type="text" 
                className="block w-full border-b border-gray-300 dark:border-gray-600 bg-transparent py-1 focus:outline-none focus:border-blue-500 transition-colors dark:text-white"
                value={formData.escort.name}
                onChange={e => handleCommonChange('escort', 'name', e.target.value)}
                placeholder="Enter Name"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Service No.</label>
                <input 
                  type="text" 
                  className="block w-full border-b border-gray-300 dark:border-gray-600 bg-transparent py-1 focus:outline-none focus:border-blue-500 transition-colors dark:text-white"
                  value={formData.escort.svcNo}
                  onChange={e => handleCommonChange('escort', 'svcNo', e.target.value)}
                  placeholder="SVC-XXXX"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Phone Number</label>
                <input 
                  type="text" 
                  className="block w-full border-b border-gray-300 dark:border-gray-600 bg-transparent py-1 focus:outline-none focus:border-blue-500 transition-colors dark:text-white"
                  value={formData.escort.phone}
                  onChange={e => handleCommonChange('escort', 'phone', e.target.value)}
                  placeholder="+234..."
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-700 print:border-gray-300 print:bg-white">
            <h3 className="font-bold text-gray-900 dark:text-white uppercase text-sm tracking-wider border-b border-gray-200 dark:border-gray-700 pb-2 mb-2">
              Enforcement Details
            </h3>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Terminal Officer Name</label>
              <input 
                type="text" 
                className="block w-full border-b border-gray-300 dark:border-gray-600 bg-transparent py-1 focus:outline-none focus:border-blue-500 transition-colors dark:text-white"
                value={formData.enforcement.name}
                onChange={e => handleCommonChange('enforcement', 'name', e.target.value)}
                placeholder="Enter Name"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Service No.</label>
                <input 
                  type="text" 
                  className="block w-full border-b border-gray-300 dark:border-gray-600 bg-transparent py-1 focus:outline-none focus:border-blue-500 transition-colors dark:text-white"
                  value={formData.enforcement.svcNo}
                  onChange={e => handleCommonChange('enforcement', 'svcNo', e.target.value)}
                  placeholder="SVC-XXXX"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Phone Number</label>
                <input 
                  type="text" 
                  className="block w-full border-b border-gray-300 dark:border-gray-600 bg-transparent py-1 focus:outline-none focus:border-blue-500 transition-colors dark:text-white"
                  value={formData.enforcement.phone}
                  onChange={e => handleCommonChange('enforcement', 'phone', e.target.value)}
                  placeholder="+234..."
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6 print:hidden bg-blue-50 dark:bg-blue-900/10 p-4 rounded-lg border border-blue-100 dark:border-blue-900/30">
          <label className="block text-sm font-medium text-blue-900 dark:text-blue-200 mb-2">Add New Item</label>
          <div className="flex gap-2">
            <select 
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as ItemType)}
              className="block w-full md:w-64 px-3 py-2 border border-blue-200 dark:border-blue-800 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-900 dark:text-white"
            >
              <option value="container">Container</option>
              <option value="truck">Truck</option>
              <option value="car">Car</option>
              <option value="equipment">Equipment</option>
              <option value="lorry">Lorry / Van</option>
              <option value="bulk">Bulk Cargo</option>
            </select>
            <button 
              onClick={addItem}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Plus size={16} className="mr-1" /> Add Item
            </button>
          </div>
        </div>

        <div className="space-y-6">
           <h3 className="text-lg font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">
             Manifest Items ({items.length})
           </h3>
           
           {items.length === 0 && (
             <div className="text-center py-12 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg">
                <Box className="mx-auto h-12 w-12 text-gray-300" />
                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No items added</h3>
                <p className="mt-1 text-sm text-gray-500">Select an item type above and click "Add Item" to start.</p>
             </div>
           )}

           {items.map((item, index) => (
             <div key={item.id} className="relative bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm print:border-gray-300 print:shadow-none print:break-inside-avoid">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                     <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                        {getItemIcon(item.type)}
                     </span>
                     <span className="font-bold text-gray-800 dark:text-white capitalize text-lg">
                        {item.type} #{index + 1}
                     </span>
                     {errors[item.id] && (
                       <span className="flex items-center text-xs text-red-600 bg-red-100 dark:bg-red-900/20 px-2 py-0.5 rounded-full ml-2">
                         <AlertCircle size={12} className="mr-1" /> Missing fields
                       </span>
                     )}
                  </div>
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-lg transition-colors print:hidden"
                    title="Remove Item"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                
                {renderItemFields(item)}
             </div>
           ))}
        </div>

        <div className="hidden print:block mt-16 pt-8 border-t border-gray-300">
           <div className="grid grid-cols-2 gap-16">
              <div>
                 <p className="text-sm font-medium mb-12">Escort Officer Signature & Date</p>
                 <div className="border-t border-black w-3/4"></div>
              </div>
              <div>
                 <p className="text-sm font-medium mb-12">Enforcement Officer Signature & Date</p>
                 <div className="border-t border-black w-3/4"></div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
}
